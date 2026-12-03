import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import { productText, type Product } from "@/lib/catalog";

export function ProductCard({ product }: { product: Product }) {
  const { t, locale, price } = useI18n();
  const image = product.images[0];
  const soldOut = product.stock < 1;
  return (
    <Link to="/shop/$slug" params={{ slug: product.slug }} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {image && (
          <img
            src={image}
            alt={productText(product, "name", locale)}
            loading="lazy"
            className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
          />
        )}
        {soldOut && (
          <span className="absolute start-3 top-3 bg-background/90 px-3 py-1 text-[0.62rem] tracking-[0.2em] uppercase">
            {t.common.soldOut}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="min-w-0 font-serif text-xl leading-snug">
          <span className="link-line">{productText(product, "name", locale)}</span>
        </h3>
        <p className="shrink-0 text-sm text-muted-foreground">{price(product.price_ils)}</p>
      </div>
    </Link>
  );
}
