import { useSuspenseQuery } from "@tanstack/react-query";
import {
  createFileRoute,
  Link,
  notFound,
  useNavigate,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/site/ProductCard";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { UpgradeChoice } from "@/components/site/UpgradeChoice";
import { ProductImage } from "@/components/site/PieceDisplay";
import { useI18n } from "@/i18n";
import { trackAddToBag } from "@/lib/analytics";
import { useCart } from "@/lib/cart";
import { inStockFirst, isCategory, productText, unitPrice, type Upgrade } from "@/lib/catalog";
import { productsQuery } from "@/lib/queries";
import { absoluteUrl, jsonLd, ORGANIZATION, pageHead } from "@/lib/seo";
import { pieceForPhoto } from "@/lib/pieces";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop/$slug")({
  loader: async ({ context, params }) => {
    const products = await context.queryClient.ensureQueryData(productsQuery);
    const product = products.find((item) => item.slug === params.slug);
    if (!product) throw notFound();
    return {
      slug: product.slug,
      name: product.name_en,
      description: product.description_en,
      price: product.price_ils,
      inStock: product.stock > 0,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return { meta: [{ title: "Spirit of Jerusalem" }, { name: "robots", content: "noindex" }] };
    const { slug, name, description, price, inStock } = loaderData;
    const path = `/shop/${slug}`;
    const image = `share-${slug}.jpg`;
    return {
      ...pageHead({
        title: `${name} | Spirit of Jerusalem`,
        description,
        path,
        image,
        imageAlt: name,
        type: "product",
      }),
      scripts: [
        jsonLd({
          "@type": "Product",
          name,
          description,
          image: absoluteUrl(`/images/${image}`),
          brand: { "@type": "Brand", name: ORGANIZATION.name },
          offers: {
            "@type": "Offer",
            url: absoluteUrl(path),
            price,
            priceCurrency: "ILS",
            availability: `https://schema.org/${inStock ? "InStock" : "OutOfStock"}`,
            seller: ORGANIZATION,
          },
        }),
      ],
    };
  },
  component: ProductPage,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p className="px-5 py-32 text-center text-muted-foreground">
      {error instanceof Error ? error.message : "Something went wrong."}
    </p>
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
  const { t, locale, price, currency } = useI18n();
  const cart = useCart();
  const navigate = useNavigate();
  const { data: products } = useSuspenseQuery(productsQuery);
  const product = products.find((item) => item.slug === slug);
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [picked, setPicked] = useState<Upgrade | undefined>();
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [lightbox, setLightbox] = useState(false);
  const zoomRef = useRef<HTMLButtonElement>(null);

  const buyRef = useRef<HTMLDivElement>(null);
  const [buyBar, setBuyBar] = useState(false);
  const purchasable = (product?.stock ?? 0) > 0;

  useEffect(() => {
    const node = buyRef.current;
    if (!node || !purchasable) return;
    const observer = new IntersectionObserver(([entry]) =>
      setBuyBar(entry ? !entry.isIntersecting : false),
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      setBuyBar(false);
    };
  }, [purchasable, slug]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-buybar", buyBar);
    return () => document.documentElement.removeAttribute("data-buybar");
  }, [buyBar]);

  if (!product) return <ProductNotFound />;

  const name = productText(product, "name", locale);
  const image = product.images[active] ?? product.images[0];
  const line = cart.lines.find((item) => item.productId === product.id);
  const inBag = line?.quantity ?? 0;
  // Once the piece is in the bag, the choice shown here is the one in the bag.
  const upgrade = line ? line.upgrade : picked;
  const total = unitPrice(product, upgrade);
  const asked =
    upgrade && product.kind ? `${name} (${t.shop.upgrade[product.kind][upgrade]})` : name;
  const available = Math.max(product.stock - inBag, 0);
  const soldOut = product.stock < 1;
  const related = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .sort(inStockFirst)
    .slice(0, 3);

  function addToBag() {
    if (!product) return;
    cart.add(product.id, quantity, product.stock, upgrade);
    trackAddToBag(product.slug, total, quantity);
    setQuantity(1);
    toast(t.shop.added, {
      description: name,
      action: { label: t.shop.viewBag, onClick: () => void navigate({ to: "/cart" }) },
    });
  }

  function onMove(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setOrigin(
      `${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 md:px-10">
      <Link to="/shop" className="link-line inline-flex items-center gap-2 text-sm">
        <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={1.4} />
        {t.shop.back}
      </Link>

      <div className="mt-5 grid gap-7 lg:grid-cols-2 lg:gap-16">
        <div>
          {image && (
            <button
              ref={zoomRef}
              type="button"
              aria-label={t.shop.zoom}
              className="relative block aspect-[4/5] w-full cursor-zoom-in overflow-clip"
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => setZoomed(false)}
              onMouseMove={onMove}
              onClick={() => setLightbox(true)}
            >
              <div
                className="size-full transition-transform duration-500 ease-out"
                style={{ transformOrigin: origin, transform: zoomed ? "scale(2)" : "scale(1)" }}
              >
                <ProductImage src={image} alt={name} priority className="size-full" />
              </div>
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
                  <ProductImage src={src} alt="" still className="size-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-6">
          <p className="eyebrow">
            {isCategory(product.category) ? t.categories[product.category].name : product.category}
          </p>
          <h1 className="mt-2 text-4xl leading-[1.05] md:text-5xl">{name}</h1>
          <p className="mt-4 font-serif text-4xl text-gold-deep">
            <span dir="ltr">{price(total)}</span>
          </p>
          <p className="mt-7 leading-relaxed text-muted-foreground">
            {productText(product, "description", locale)}
          </p>

          {product.kind && (
            <UpgradeChoice
              kind={product.kind}
              value={upgrade}
              onChange={(next) => {
                setPicked(next);
                if (line) cart.setUpgrade(product.id, next);
              }}
            />
          )}

          <p className="mt-7 font-semibold">
            {soldOut
              ? t.common.soldOut
              : product.stock === 1
                ? t.shop.onlyOne
                : t.shop.inStock.replace("{n}", String(product.stock))}
          </p>

          <div ref={buyRef} className="mt-4 flex flex-wrap items-center gap-3">
            {soldOut ? (
              <WhatsAppButton
                message={`${t.shop.askMessage}${asked}`}
                label={t.shop.askSimilar}
                className="btn-solid w-full"
              />
            ) : (
              <>
                {available > 1 && (
                  <div
                    className="flex items-center rounded-full border border-navy"
                    role="group"
                    aria-label={t.shop.quantity}
                  >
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
                )}
                {available > 0 && (
                  <button type="button" className="btn btn-solid flex-1" onClick={addToBag}>
                    {t.shop.add}
                  </button>
                )}
                {inBag > 0 && (
                  <Link
                    to="/cart"
                    className={cn("btn flex-1", available > 0 ? "btn-line" : "btn-solid")}
                  >
                    {t.shop.viewBag} ({inBag})
                  </Link>
                )}
              </>
            )}
          </div>
          {!soldOut && (
            <p className="mt-4 leading-relaxed text-muted-foreground">{t.shop.buyNote}</p>
          )}

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.shop.photoNote}</p>

          <dl className="mt-10 divide-y divide-border border-y border-border">
            {product.materials_en && (
              <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
                <dt className="text-muted-foreground">{t.shop.materials}</dt>
                <dd className="leading-relaxed">{productText(product, "materials", locale)}</dd>
              </div>
            )}
            {product.care_en && (
              <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
                <dt className="text-muted-foreground">{t.shop.care}</dt>
                <dd className="leading-relaxed">{productText(product, "care", locale)}</dd>
              </div>
            )}
          </dl>

          {!soldOut && (
            <WhatsAppButton
              message={`${t.shop.askMessage}${asked}`}
              label={t.shop.ask}
              className="mt-8"
            />
          )}
          {currency === "USD" && (
            <p className="mt-6 text-sm text-muted-foreground">{t.common.approxUsd}</p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 md:mt-24">
          <h2 className="text-4xl">{t.shop.related}</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3 lg:gap-x-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {buyBar && !soldOut && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-border bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
          <span className="font-serif text-2xl" dir="ltr">
            {price(total)}
          </span>
          {available > 0 ? (
            <button type="button" className="btn btn-solid" onClick={addToBag}>
              {t.shop.add}
            </button>
          ) : (
            <Link to="/cart" className="btn btn-solid">
              {t.shop.viewBag} ({inBag})
            </Link>
          )}
        </div>
      )}

      <Dialog open={lightbox} onOpenChange={setLightbox}>
        <DialogContent
          className="max-h-[92vh] max-w-[min(92vw,56rem)] overflow-auto border-0 bg-background p-2"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            zoomRef.current?.focus();
          }}
        >
          <DialogTitle className="sr-only">{name}</DialogTitle>
          {pieceForPhoto(image) ? (
            <ProductImage src={image} alt={name} className="mx-auto h-[80vh] w-full" />
          ) : (
            image && <img src={image} alt={name} className="h-auto w-full" />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
