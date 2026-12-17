import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { CATEGORIES } from "@/lib/catalog";
import { en } from "@/i18n/en";
import { resolveSiteImage } from "@/lib/images";

type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type ProductInsert = Database["public"]["Tables"]["products"]["Insert"];

const KEY = ["admin", "products"];
const label = "block text-xs tracking-[0.12em] text-muted-foreground uppercase";
const input = "field mt-1 text-foreground normal-case tracking-normal";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function ProductsPanel() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<ProductRow | "new" | null>(null);

  const { data: products, isPending } = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: true });
      if (error) throw new Error(error.message);
      return data.map((product) => ({ ...product, images: product.images.map(resolveSiteImage) }));
    },
  });

  const refresh = async () => {
    await queryClient.invalidateQueries({ queryKey: KEY });
    await queryClient.invalidateQueries({ queryKey: ["products"] });
  };

  const patch = useMutation({
    mutationFn: async ({ id, values }: { id: string; values: Partial<ProductInsert> }) => {
      const { error } = await supabase.from("products").update(values).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: refresh,
    onError: (error) => toast.error(error.message),
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-3xl">Products & stock</h2>
        <button type="button" className="btn btn-solid" onClick={() => setEditing("new")}>
          Add a piece
        </button>
      </div>
      {isPending ? (
        <p className="mt-8 text-muted-foreground">Loading…</p>
      ) : (
        <ul className="mt-8 border-t border-border">
          {(products ?? []).map((product) => (
            <li key={product.id} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-4 border-b border-border py-4 md:grid-cols-[4rem_minmax(0,1fr)_7rem_8rem_auto]">
              <div className="aspect-square overflow-hidden bg-secondary">
                {product.images[0] && <img src={product.images[0]} alt="" className="size-full object-cover" />}
              </div>
              <div className="min-w-0">
                <p className="truncate font-serif text-xl">{product.name_en}</p>
                <p className="text-xs text-muted-foreground">
                  {product.category} · {product.is_active ? "Visible" : "Hidden"}
                  {product.is_featured ? " · Featured" : ""}
                </p>
              </div>
              <p className="col-start-2 text-sm md:col-start-3">₪{product.price_ils}</p>
              <label className="col-start-2 flex items-center gap-2 text-xs text-muted-foreground md:col-start-4">
                Stock
                <input
                  type="number"
                  min={0}
                  defaultValue={product.stock}
                  key={product.stock}
                  aria-label={`Stock for ${product.name_en}`}
                  className="w-16 border border-input bg-transparent px-2 py-1 text-base text-foreground"
                  onBlur={(event) => {
                    const stock = Math.max(0, Math.floor(Number(event.target.value) || 0));
                    if (stock !== product.stock) patch.mutate({ id: product.id, values: { stock } });
                  }}
                />
              </label>
              <button type="button" className="link-line col-start-2 w-fit cursor-pointer text-xs tracking-[0.12em] uppercase md:col-start-5" onClick={() => setEditing(product)}>
                Edit
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto bg-background">
          <DialogTitle className="font-serif text-3xl font-medium">{editing === "new" ? "Add a piece" : "Edit piece"}</DialogTitle>
          <DialogDescription>Prices are in shekels. Hebrew fields may be left empty and will fall back to English.</DialogDescription>
          {editing !== null && (
            <ProductForm
              product={editing === "new" ? null : editing}
              onDone={async () => {
                await refresh();
                setEditing(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ProductForm({ product, onDone }: { product: ProductRow | null; onDone: () => Promise<void> }) {
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [uploading, setUploading] = useState(false);

  const save = useMutation({
    mutationFn: async (values: ProductInsert) => {
      const { error } = product
        ? await supabase.from("products").update(values).eq("id", product.id)
        : await supabase.from("products").insert(values);
      if (error) throw new Error(error.message);
    },
    onSuccess: async () => {
      toast.success("Saved");
      await onDone();
    },
    onError: (error) => toast.error(error.message),
  });

  const remove = useMutation({
    mutationFn: async () => {
      if (!product) return;
      const { error } = await supabase.from("products").delete().eq("id", product.id);
      if (error) throw new Error(error.message);
    },
    onSuccess: async () => {
      toast.success("Deleted");
      await onDone();
    },
    onError: (error) => toast.error(error.message),
  });

  async function onUpload(files: FileList | null) {
    if (!files) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const path = `${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from("product-images").upload(path, file, { contentType: file.type });
      if (error) toast.error(error.message);
      else setImages((current) => [...current, `/api/media/${path}`]);
    }
    setUploading(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const name = value("name_en");
    save.mutate({
      name_en: name,
      name_he: value("name_he"),
      slug: value("slug") || slugify(name),
      category: value("category"),
      price_ils: Math.max(0, Math.round(Number(value("price_ils")) || 0)),
      stock: Math.max(0, Math.floor(Number(value("stock")) || 0)),
      description_en: value("description_en"),
      description_he: value("description_he"),
      materials_en: value("materials_en"),
      materials_he: value("materials_he"),
      care_en: value("care_en"),
      care_he: value("care_he"),
      is_active: form.get("is_active") === "on",
      is_featured: form.get("is_featured") === "on",
      images,
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={label}>
          Name (English) *
          <input name="name_en" required maxLength={120} defaultValue={product?.name_en ?? ""} className={input} />
        </label>
        <label className={label}>
          Name (Hebrew)
          <input name="name_he" maxLength={120} dir="rtl" defaultValue={product?.name_he ?? ""} className={input} />
        </label>
        <label className={label}>
          Collection *
          <select name="category" required defaultValue={product?.category ?? "jewelry"} className={`${input} cursor-pointer`}>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {en.categories[category].name}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          Web address name
          <input name="slug" maxLength={80} pattern="[a-z0-9-]*" placeholder="made from the name" defaultValue={product?.slug ?? ""} className={input} />
        </label>
        <label className={label}>
          Price (₪) *
          <input name="price_ils" type="number" min={0} required defaultValue={product?.price_ils ?? ""} className={input} />
        </label>
        <label className={label}>
          Stock *
          <input name="stock" type="number" min={0} required defaultValue={product?.stock ?? 1} className={input} />
        </label>
      </div>
      {(
        [
          ["description", "Description"],
          ["materials", "Materials"],
          ["care", "Care"],
        ] as const
      ).map(([field, title]) => (
        <div key={field} className="grid gap-6 sm:grid-cols-2">
          <label className={label}>
            {title} (English)
            <textarea name={`${field}_en`} rows={3} maxLength={2000} defaultValue={product?.[`${field}_en`] ?? ""} className={`${input} resize-y`} />
          </label>
          <label className={label}>
            {title} (Hebrew)
            <textarea name={`${field}_he`} rows={3} maxLength={2000} dir="rtl" defaultValue={product?.[`${field}_he`] ?? ""} className={`${input} resize-y`} />
          </label>
        </div>
      ))}

      <div>
        <p className={label}>Photographs</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((src) => (
            <div key={src} className="relative size-24 overflow-hidden bg-secondary">
              <img src={src} alt="" className="size-full object-cover" />
              <button
                type="button"
                aria-label="Remove photograph"
                className="absolute end-1 top-1 flex size-6 cursor-pointer items-center justify-center rounded-full bg-background text-sm"
                onClick={() => setImages((current) => current.filter((item) => item !== src))}
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          aria-label="Add photographs"
          disabled={uploading}
          onChange={(event) => {
            void onUpload(event.target.files);
            event.target.value = "";
          }}
          className="mt-4 block text-sm file:me-4 file:cursor-pointer file:border file:border-navy file:bg-transparent file:px-4 file:py-2 file:text-xs file:tracking-[0.12em] file:uppercase"
        />
        {uploading && <p className="mt-2 text-xs text-muted-foreground">Uploading…</p>}
      </div>

      <div className="flex flex-wrap gap-8 text-sm">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" name="is_active" defaultChecked={product?.is_active ?? true} /> Visible in the boutique
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" name="is_featured" defaultChecked={product?.is_featured ?? false} /> Featured on the home page
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <button type="submit" className="btn btn-solid" disabled={save.isPending || uploading}>
          Save
        </button>
        {product && (
          <button
            type="button"
            className="link-line cursor-pointer text-xs tracking-[0.12em] text-destructive uppercase"
            disabled={remove.isPending}
            onClick={() => {
              if (window.confirm(`Delete "${product.name_en}"? This cannot be undone.`)) remove.mutate();
            }}
          >
            Delete piece
          </button>
        )}
      </div>
    </form>
  );
}
