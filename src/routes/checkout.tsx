import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Sprig } from "@/components/site/Botanical";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { useCart } from "@/lib/cart";
import { cartTotal, productText } from "@/lib/catalog";
import { productsQuery } from "@/lib/queries";
import { placeOrder } from "@/lib/shop.functions";
import type { OrderInput } from "@/lib/shop.schemas";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: en.checkout.metaTitle },
      { name: "description", content: "Complete your Spirit of Jerusalem order." },
      { property: "og:title", content: en.checkout.metaTitle },
      { property: "og:description", content: "Complete your Spirit of Jerusalem order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { t, locale, currency, price } = useI18n();
  const c = t.checkout;
  const cart = useCart();
  const queryClient = useQueryClient();
  const { data: products } = useQuery(productsQuery);
  const place = useServerFn(placeOrder);
  const [confirmed, setConfirmed] = useState<{ orderNumber: string; totalIls: number } | null>(null);

  const mutation = useMutation({
    mutationFn: (data: OrderInput) => place({ data }),
    onSuccess: async (result) => {
      await queryClient.invalidateQueries({ queryKey: productsQuery.queryKey });
      if (result.ok) {
        setConfirmed({ orderNumber: result.orderNumber, totalIls: result.totalIls });
        cart.clear();
      }
    },
  });

  if (confirmed) {
    return (
      <div role="status" className="mx-auto max-w-2xl px-5 py-28 text-center md:px-10">
        <Sprig className="mx-auto" />
        <h1 className="mt-6 text-5xl md:text-6xl">{c.successTitle}</h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">{c.successBody.replace("{n}", confirmed.orderNumber)}</p>
        <p className="mt-4 font-serif text-3xl" dir="ltr">
          {price(confirmed.totalIls)}
        </p>
        <Link to="/shop" className="btn btn-line mt-10">
          {c.backToShop}
        </Link>
      </div>
    );
  }

  if (!cart.ready || !products) {
    return <div className="mx-auto max-w-5xl px-5 py-32 md:px-10" aria-busy="true" />;
  }

  const lines = cart.lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product && product.stock > 0 ? [{ product, quantity: Math.min(line.quantity, product.stock) }] : [];
  });

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-32 text-center md:px-10">
        <p className="font-serif text-2xl text-muted-foreground italic">{t.cart.empty}</p>
        <Link to="/shop" className="btn btn-solid mt-10">
          {t.cart.continue}
        </Link>
      </div>
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => {
      const entry = form.get(key);
      return typeof entry === "string" ? entry.trim() : "";
    };
    mutation.mutate({
      customer: {
        name: value("name"),
        email: value("email"),
        phone: value("phone"),
        address_line: value("address_line"),
        city: value("city"),
        postal_code: value("postal_code"),
        country: value("country"),
        notes: value("notes"),
        display_currency: currency,
        locale,
      },
      items: lines.map((line) => ({ product_id: line.product.id, quantity: line.quantity })),
    });
  }

  const label = "block text-xs tracking-[0.14em] text-muted-foreground uppercase";
  const input = "field mt-1 text-foreground normal-case tracking-normal";
  const problem = mutation.data && !mutation.data.ok ? mutation.data.reason : mutation.isError ? "failed" : null;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-16 md:px-10 md:pt-24">
      <h1 className="text-5xl md:text-6xl">{c.title}</h1>
      <div className="mt-12 grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <form onSubmit={onSubmit} className="space-y-12">
          <fieldset className="space-y-7">
            <legend className="font-serif text-2xl">{c.contact}</legend>
            <label className={label}>
              {c.name} *
              <input name="name" required maxLength={120} autoComplete="name" className={input} />
            </label>
            <div className="grid gap-7 sm:grid-cols-2">
              <label className={label}>
                {c.email} *
                <input name="email" type="email" required maxLength={255} autoComplete="email" dir="ltr" className={input} />
              </label>
              <label className={label}>
                {c.phone} *
                <input name="phone" type="tel" required minLength={5} maxLength={40} autoComplete="tel" dir="ltr" className={input} />
              </label>
            </div>
          </fieldset>
          <fieldset className="space-y-7">
            <legend className="font-serif text-2xl">{c.delivery}</legend>
            <label className={label}>
              {c.address} *
              <input name="address_line" required maxLength={200} autoComplete="street-address" className={input} />
            </label>
            <div className="grid gap-7 sm:grid-cols-3">
              <label className={label}>
                {c.city} *
                <input name="city" required maxLength={100} autoComplete="address-level2" className={input} />
              </label>
              <label className={label}>
                {c.postal}
                <input name="postal_code" maxLength={20} autoComplete="postal-code" dir="ltr" className={input} />
              </label>
              <label className={label}>
                {c.country} *
                <input name="country" required maxLength={80} autoComplete="country-name" className={input} />
              </label>
            </div>
            <label className={label}>
              {c.notes}
              <textarea name="notes" rows={3} maxLength={1000} className={`${input} resize-y`} />
            </label>
          </fieldset>

          <div className="border border-dashed border-gold-deep/60 p-6">
            <p className="text-xs tracking-[0.14em] text-gold-deep uppercase">{c.paymentNoticeTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.paymentNotice}</p>
          </div>

          {problem && (
            <p role="alert" className="text-sm text-destructive">
              {problem === "out_of_stock" ? c.outOfStock : t.common.error}
            </p>
          )}
          <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={mutation.isPending}>
            {mutation.isPending ? c.placing : c.place}
          </button>
        </form>

        <aside className="h-fit bg-card p-8 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl">{c.summary}</h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {lines.map(({ product, quantity }) => (
              <li key={product.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-4 text-sm">
                <span className="min-w-0">
                  {productText(product, "name", locale)} <span className="text-muted-foreground">× {quantity}</span>
                </span>
                <span dir="ltr">{price(product.price_ils * quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-baseline justify-between">
            <span className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{c.total}</span>
            <span className="font-serif text-3xl" dir="ltr">
              {price(cartTotal(cart.lines, products))}
            </span>
          </p>
          <p className="mt-4 text-xs text-muted-foreground">{t.cart.shippingNote}</p>
          <p className="mt-2 text-xs text-muted-foreground">{t.common.approxUsd}</p>
        </aside>
      </div>
    </div>
  );
}
