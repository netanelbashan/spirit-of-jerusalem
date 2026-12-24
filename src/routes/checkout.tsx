import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Sprig } from "@/components/site/Botanical";
import { focusOnArrival } from "@/components/site/FormSent";
import { ProductImage } from "@/components/site/PieceDisplay";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { useCart } from "@/lib/cart";
import { readLastOrder, saveLastOrder, type LastOrder } from "@/lib/last-order";
import { cartTotal, productText, unitPrice } from "@/lib/catalog";
import { productsQuery } from "@/lib/queries";
import { checkAnswers, composeMessage, formValue, openWhatsApp, PHONE_PATTERN } from "@/lib/site";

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
  const { data: products } = useQuery(productsQuery);
  // Kept until the tab closes, so a visitor who comes back from WhatsApp can still send the order.
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(null);
  useEffect(() => setLastOrder(readLastOrder()), []);

  if (!cart.ready || !products) {
    return <div className="mx-auto max-w-5xl px-5 py-32 md:px-10" aria-busy="true" />;
  }

  const lines = cart.lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product && product.stock > 0
      ? [
          {
            product,
            quantity: Math.min(line.quantity, product.stock),
            unit: unitPrice(product, line.upgrade),
            fitting:
              line.upgrade && product.kind ? t.shop.upgrade[product.kind][line.upgrade] : undefined,
          },
        ]
      : [];
  });

  if (lines.length === 0 && lastOrder) {
    return (
      <div role="status" className="mx-auto max-w-2xl px-5 py-28 text-center md:px-10">
        <Sprig className="mx-auto" />
        <h1 ref={focusOnArrival} tabIndex={-1} className="mt-6 text-5xl outline-none md:text-6xl">
          {c.successTitle}
        </h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          {c.successBody.replace("{n}", lastOrder.orderNumber)}
        </p>
        <p className="mt-4 font-serif text-3xl">
          <span dir="ltr">{price(lastOrder.totalIls)}</span>
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={lastOrder.href}
            data-resend
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            {t.common.openWhatsApp}
          </a>
          <Link to="/shop" className="btn btn-line">
            {c.backToShop}
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-32 text-center md:px-10">
        <p className="font-serif text-2xl text-muted-foreground">{t.cart.empty}</p>
        <Link to="/shop" className="btn btn-solid mt-10">
          {t.cart.continue}
        </Link>
      </div>
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkAnswers(event.currentTarget)) return;
    const form = new FormData(event.currentTarget);
    const value = (key: string) => formValue(form, key);
    // Short enough to read out on the phone; the studio confirms stock and price by hand.
    const orderNumber = `SOJ-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    const totalIls = lines.reduce((sum, line) => sum + line.unit * line.quantity, 0);
    const message = composeMessage(`${c.orderTitle} ${orderNumber}`, [
      ...lines.map(({ product, quantity, unit, fitting }): [string, string] => [
        `${quantity} × ${productText(product, "name", locale)}${fitting ? ` + ${fitting}` : ""}`,
        `₪${unit * quantity}`,
      ]),
      [c.total, `₪${totalIls}`],
      [c.name, value("name")],
      [c.email, value("email")],
      [c.phone, value("phone")],
      [c.address, value("address_line")],
      [c.city, value("city")],
      [c.postal, value("postal_code")],
      [c.country, value("country")],
      [c.notes.replace(/\s*\(.*\)$/, ""), value("notes")],
    ]);
    const order = { orderNumber, totalIls, href: openWhatsApp(message, "order", totalIls) };
    saveLastOrder(order);
    setLastOrder(order);
    window.scrollTo(0, 0);
    cart.clear();
  }

  const label = "field-label";
  const input = "field mt-2";

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 md:px-10 md:pt-14">
      <h1 className="text-5xl md:text-6xl">{c.title}</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16">
        <form onSubmit={onSubmit} className="space-y-10">
          <fieldset className="space-y-5">
            <legend className="mb-5 font-serif text-3xl">{c.contact}</legend>
            <label className={label}>
              {c.name} *
              <input name="name" required maxLength={120} autoComplete="name" className={input} />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={label}>
                {c.email} *
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="email"
                  dir="ltr"
                  className={input}
                />
              </label>
              <label className={label}>
                {c.phone} *
                <input
                  name="phone"
                  type="tel"
                  pattern={PHONE_PATTERN}
                  title={t.common.phoneHint}
                  required
                  maxLength={40}
                  autoComplete="tel"
                  dir="ltr"
                  className={input}
                />
              </label>
            </div>
          </fieldset>
          <fieldset className="space-y-5">
            <legend className="mb-5 font-serif text-3xl">{c.delivery}</legend>
            <label className={label}>
              {c.address} *
              <input
                name="address_line"
                required
                maxLength={200}
                autoComplete="street-address"
                className={input}
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-3">
              <label className={label}>
                {c.city} *
                <input
                  name="city"
                  required
                  maxLength={100}
                  autoComplete="address-level2"
                  className={input}
                />
              </label>
              <label className={label}>
                {c.postal} <span className="font-normal text-muted-foreground">({c.optional})</span>
                <input
                  name="postal_code"
                  maxLength={20}
                  autoComplete="postal-code"
                  dir="ltr"
                  className={input}
                />
              </label>
              <label className={label}>
                {c.country} *
                <input
                  key={locale}
                  name="country"
                  defaultValue={c.countryDefault}
                  required
                  maxLength={80}
                  autoComplete="country-name"
                  className={input}
                />
              </label>
            </div>
            <label className={label}>
              {c.notes}
              <textarea name="notes" rows={3} maxLength={1000} className={`${input} resize-y`} />
            </label>
          </fieldset>

          <div className="rounded-2xl bg-turquoise-soft/45 p-5 md:p-6">
            <p className="font-serif text-2xl">{c.paymentNoticeTitle}</p>
            <p className="mt-1 leading-relaxed">{c.paymentNotice}</p>
          </div>

          <button type="submit" className="btn btn-solid w-full sm:w-auto">
            {c.place}
          </button>
        </form>

        <aside className="order-first h-fit rounded-3xl bg-stone p-5 md:p-8 lg:sticky lg:top-24 lg:order-none">
          <h2 className="font-serif text-2xl">{c.summary}</h2>
          <ul className="mt-4 space-y-4">
            {lines.map(({ product, quantity, unit, fitting }) => (
              <li
                key={product.id}
                className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-4"
              >
                <ProductImage src={product.images[0]} alt="" still className="aspect-[4/5]" />
                <span className="min-w-0">
                  {productText(product, "name", locale)}
                  {quantity > 1 && <span className="text-muted-foreground"> × {quantity}</span>}
                  {fitting && <span className="block text-sm">{fitting}</span>}
                </span>
                <span dir="ltr">{price(unit * quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-baseline justify-between border-t border-foreground/20 pt-4">
            <span className="text-lg">{c.total}</span>
            <span className="font-serif text-3xl" dir="ltr">
              {price(cartTotal(cart.lines, products))}
            </span>
          </p>
          <p className="mt-2">{t.cart.shippingNote}</p>
          {currency === "USD" && <p className="mt-2 text-sm">{t.common.approxUsd}</p>}
        </aside>
      </div>
    </div>
  );
}
