import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound, useNavigate, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ZoomIn } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/site/ProductCard";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useI18n } from "@/i18n";
import { useCart } from "@/lib/cart";
import { isCategory, productText } from "@/lib/catalog";
import { productsQuery } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop/$slug")({
  loader: async ({ context, params }) => {
    const products = await context.queryClient.ensureQueryData(productsQuery);
    const product = products.find((item) => item.slug === params.slug);
    if (!product) throw notFound();
    return { name: product.name_en, description: product.description_en };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Spirit of Jerusalem" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.name} — Spirit of Jerusalem`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p className="px-5 py-32 text-center text-muted-foreground">{error instanceof Error ? error.message : "Something went wrong."}</p>
  ),
  notFoundComponent: ProductNotFound,
});

function ProductNotFound() {
  const { t } = useI18n();
  return (
    <div className="px-5 py-32 text-center">
      <p className="font-serif text-3xl">{t.shop.notFound}</p>
      <Link to="/shop" className="btn btn-line mt-8">
        {t.shop.back}
      </Link>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const { t, locale, price } = useI18n();
  const cart = useCart();
  const navigate = useNavigate();
  const { data: products } = useSuspenseQuery(productsQuery);
  const product = products.find((item) => item.slug === slug);
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [lightbox, setLightbox] = useState(false);

  if (!product) return <ProductNotFound />;

  const name = productText(product, "name", locale);
  const image = product.images[active] ?? product.images[0];
  const inBag = cart.lines.find((line) => line.productId === product.id)?.quantity ?? 0;
  const available = Math.max(product.stock - inBag, 0);
  const soldOut = product.stock < 1;
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 3);

  function onMove(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setOrigin(`${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`);
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 md:px-10">
      <Link to="/shop" className="link-line inline-flex items-center gap-2 text-sm">
        <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={1.4} />
        {t.shop.back}
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          {image && (
            <button
              type="button"
              aria-label={t.shop.zoom}
              className="relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-secondary"
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => setZoomed(false)}
              onMouseMove={onMove}
              onClick={() => setLightbox(true)}
            >
              <img
                src={image}
                alt={name}
                fetchPriority="high"
                width={1200}
                height={1500}
                className="size-full object-cover transition-transform duration-500 ease-out"
                style={{ transformOrigin: origin, transform: zoomed ? "scale(2)" : "scale(1)" }}
              />
              <span className="absolute end-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-background/85">
                <ZoomIn className="size-4" strokeWidth={1.4} />
              </span>
            </button>
          )}
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {product.images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`${name} ${index + 1}`}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                  className={cn(
                    "aspect-square w-20 shrink-0 cursor-pointer overflow-hidden border transition-colors duration-500",
                    index === active ? "border-navy" : "border-transparent",
                  )}
                >
                  <img src={src} alt="" loading="lazy" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-6">
          <p className="eyebrow">
            {isCategory(product.category) ? t.categories[product.category].name : product.category}
          </p>
          <h1 className="mt-4 text-5xl leading-[1.05] md:text-6xl">{name}</h1>
          <p className="mt-5 font-serif text-3xl text-gold-deep" dir="ltr">
            {price(product.price_ils)}
          </p>
          <p className="mt-7 leading-relaxed text-muted-foreground">{productText(product, "description", locale)}</p>

          <p className="mt-8 text-sm">
            {soldOut ? t.common.soldOut : product.stock === 1 ? t.shop.onlyOne : t.shop.inStock.replace("{n}", String(product.stock))}
          </p>

          {!soldOut && (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center border border-navy" role="group" aria-label={t.shop.quantity}>
                <button
                  type="button"
                  aria-label="−"
                  className="flex size-12 cursor-pointer items-center justify-center disabled:opacity-30"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  <Minus className="size-4" strokeWidth={1.4} />
                </button>
                <span className="w-8 text-center" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="+"
                  className="flex size-12 cursor-pointer items-center justify-center disabled:opacity-30"
                  disabled={quantity >= available}
                  onClick={() => setQuantity((value) => Math.min(available, value + 1))}
                >
                  <Plus className="size-4" strokeWidth={1.4} />
                </button>
              </div>
              <button
                type="button"
                className="btn btn-solid flex-1"
                disabled={available < 1}
                onClick={() => {
                  cart.add(product.id, quantity, product.stock);
                  setQuantity(1);
                  toast(t.shop.added, {
                    description: name,
                    action: { label: t.shop.viewBag, onClick: () => void navigate({ to: "/cart" }) },
                  });
                }}
              >
                {t.shop.add}
              </button>
            </div>
          )}
          {inBag > 0 && (
            <Link to="/cart" className="link-line mt-5 inline-block text-sm">
              {t.shop.viewBag} ({inBag})
            </Link>
          )}

          <dl className="mt-10 divide-y divide-border border-y border-border">
            {product.materials_en && (
              <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
                <dt className="text-sm text-muted-foreground">{t.shop.materials}</dt>
                <dd className="text-sm leading-relaxed">{productText(product, "materials", locale)}</dd>
              </div>
            )}
            {product.care_en && (
              <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
                <dt className="text-sm text-muted-foreground">{t.shop.care}</dt>
                <dd className="text-sm leading-relaxed">{productText(product, "care", locale)}</dd>
              </div>
            )}
          </dl>

          <WhatsAppButton message={`${t.shop.askMessage}${name}`} className="mt-8" />
          <p className="mt-6 text-sm text-muted-foreground">{t.common.approxUsd}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="text-4xl">{t.shop.related}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <Dialog open={lightbox} onOpenChange={setLightbox}>
        <DialogContent className="max-h-[92vh] max-w-[min(92vw,56rem)] overflow-auto border-0 bg-background p-2">
          <DialogTitle className="sr-only">{name}</DialogTitle>
          {image && <img src={image} alt={name} className="h-auto w-full" />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
