"use client";

import { ProductText, T } from "@/components/site/T";
import { E } from "@/panel/edit/Content";
import Link from "next/link";
import { useI18n } from "@/i18n";
import { productText, type Product } from "@/lib/catalog";
import { imageKey, ProductImage } from "./PieceDisplay";

export function ProductCard({ product }: { product: Product }) {
  const { locale, price } = useI18n();
  const image = product.images[0];
  const soldOut = product.stock < 1;
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative">
        <ProductImage
          src={image}
          alt={productText(product, "name", locale)}
          className="aspect-[4/5]"
          editKey={imageKey(product)}
        />
        {soldOut && (
          <span className="absolute start-0 bottom-2 rounded-full bg-navy px-3 py-1 text-sm text-background">
            <T k="common.soldOut" />
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="min-w-0 font-serif text-xl leading-snug">
          <span className="link-line">
            <ProductText product={product} field="name" />
          </span>
        </h3>
        <p className="shrink-0 text-muted-foreground">
          <span dir="ltr">
            {product.item ? (
              <E
                k={`item:${product.item}:price`}
                v={price(product.price_ils)}
                label="מחיר בשקלים"
              />
            ) : (
              price(product.price_ils)
            )}
          </span>
        </p>
      </div>
    </Link>
  );
}
