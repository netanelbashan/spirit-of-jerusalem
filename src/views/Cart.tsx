"use client";

import { T } from "@/components/site/T";
import Link from "next/link";
import { useProducts } from "@/lib/site-data";
import { Minus, Plus } from "lucide-react";
import { ProductImage } from "@/components/site/PieceDisplay";
import { useI18n } from "@/i18n";
import { useCart } from "@/lib/cart";
import { cartTotal, productText, unitPrice } from "@/lib/catalog";

export function CartView() {
  const { t, locale, price, currency } = useI18n();
  const cart = useCart();
  // The bag lives in the visitor's browser, so this page fills in after it loads.
  const products = useProducts();

  if (!cart.ready || !products) {
    return <div className="mx-auto max-w-4xl px-5 py-32 md:px-10" aria-busy="true" />;
  }

  if (cart.lines.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-32 text-center md:px-10">
        <h1 className="text-5xl md:text-6xl">
          <T k="cart.title" />
        </h1>
        <p className="mt-6 font-serif text-2xl text-muted-foreground">
          <T k="cart.empty" />
        </p>
        <Link href="/shop" className="btn btn-solid mt-10">
          <T k="cart.continue" />
        </Link>
      </div>
    );
  }

  const total = cartTotal(cart.lines, products);
  const purchasable = cart.lines.some(
    (line) => (products.find((p) => p.id === line.productId)?.stock ?? 0) > 0,
  );

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 md:px-10 md:pt-14">
      <h1 className="text-5xl md:text-6xl">
        <T k="cart.title" />
      </h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <ul className="border-t border-border">
          {cart.lines.map((line) => {
            const product = products.find((item) => item.id === line.productId);
            if (!product || product.stock < 1) {
              return (
                <li
                  key={line.productId}
                  className="flex items-center justify-between gap-4 border-b border-border py-6 text-muted-foreground"
                >
                  <span>
                    {product ? productText(product, "name", locale) : "—"} ·{" "}
                    <T k="cart.unavailable" />
                  </span>
                  <button
                    type="button"
                    className="min-h-11 cursor-pointer underline underline-offset-4"
                    onClick={() => cart.remove(line.productId)}
                  >
                    <T k="cart.remove" />
                  </button>
                </li>
              );
            }
            const quantity = Math.min(line.quantity, product.stock);
            const name = productText(product, "name", locale);
            return (
              <li
                key={line.productId}
                className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-5 border-b border-border py-6 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center"
              >
                <Link href={`/shop/${product.slug}`} className="block">
                  <ProductImage src={product.images[0]} alt={name} still className="aspect-[4/5]" />
                </Link>
                <div className="min-w-0">
                  <h2 className="font-serif text-2xl">{name}</h2>
                  {line.upgrade && product.kind && (
                    <p className="mt-1">
                      <T k={`shop.upgrade.${product.kind}.${line.upgrade}`} />
                    </p>
                  )}
                  {quantity > 1 && (
                    <p className="mt-1 text-muted-foreground">
                      <span dir="ltr">{price(unitPrice(product, line.upgrade))}</span>
                    </p>
                  )}
                  <div className="mt-4 flex items-center gap-5">
                    {product.stock > 1 && (
                      <div
                        className="flex items-center rounded-full border border-input"
                        role="group"
                        aria-label={t.shop.quantity}
                      >
                        <button
                          type="button"
                          aria-label="−"
                          className="flex size-11 cursor-pointer items-center justify-center"
                          onClick={() => cart.setQuantity(product.id, quantity - 1)}
                        >
                          <Minus className="size-3.5" strokeWidth={1.4} />
                        </button>
                        <span className="w-7 text-center text-sm">{quantity}</span>
                        <button
                          type="button"
                          aria-label="+"
                          className="flex size-11 cursor-pointer items-center justify-center disabled:opacity-30"
                          disabled={quantity >= product.stock}
                          onClick={() => cart.setQuantity(product.id, quantity + 1)}
                        >
                          <Plus className="size-3.5" strokeWidth={1.4} />
                        </button>
                      </div>
                    )}
                    <button
                      type="button"
                      className="min-h-11 cursor-pointer underline underline-offset-4"
                      onClick={() => cart.remove(product.id)}
                    >
                      <T k="cart.remove" />
                    </button>
                  </div>
                </div>
                <p className="col-start-2 font-serif text-2xl sm:col-start-3">
                  <span dir="ltr">{price(unitPrice(product, line.upgrade) * quantity)}</span>
                </p>
              </li>
            );
          })}
        </ul>

        <aside className="h-fit rounded-3xl bg-stone p-6 md:p-8 lg:sticky lg:top-24">
          <p className="flex items-baseline justify-between gap-6">
            <span className="text-lg">
              <T k="cart.subtotal" />
            </span>
            <span className="font-serif text-4xl" dir="ltr" data-testid="bag-total">
              {price(total)}
            </span>
          </p>
          <p className="mt-4 leading-relaxed">
            <T k="shop.buyNote" />
          </p>
          {currency === "USD" && (
            <p className="mt-3 text-sm">
              <T k="common.approxUsd" />
            </p>
          )}
          {purchasable && (
            <Link href="/checkout" className="btn btn-solid mt-6 w-full">
              <T k="cart.checkout" />
            </Link>
          )}
          <Link href="/shop" className="btn btn-line mt-3 w-full">
            <T k="cart.continue" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
