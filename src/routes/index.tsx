import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { jewelryTree, mouldsFlowers, mouldsTeardrops, necklaces, plaqueWood } from "@/lib/images";
import { Sprig } from "@/components/site/Botanical";
import { HangingPendants } from "@/components/site/HangingPendants";
import { KeepsakeDrawing } from "@/components/site/KeepsakeDrawing";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { WhyUs } from "@/components/site/WhyUs";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { CATEGORIES, FAMILY_PIECES, inStockFirst } from "@/lib/catalog";
import { productsQuery } from "@/lib/queries";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  head: () => ({
    meta: [
      { title: en.home.metaTitle },
      { name: "description", content: en.home.metaDescription },
      { property: "og:title", content: en.home.metaTitle },
      { property: "og:description", content: en.home.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p className="px-5 py-32 text-center text-muted-foreground">
      {error instanceof Error ? error.message : "Something went wrong."}
    </p>
  ),
  notFoundComponent: () => <p className="px-5 py-32 text-center">Not found</p>,
});

const RANGES: Record<(typeof CATEGORIES)[number], [number, number]> = {
  jewelry: [85, 180],
  bookmarks: [85, 180],
  coasters: [180, 450],
  "home-judaica": [180, 450],
  keepsakes: [450, 1200],
};

function Index() {
  const { t, price } = useI18n();
  const { data: products } = useSuspenseQuery(productsQuery);
  const featured = products
    .filter((product) => product.is_featured)
    .sort(inStockFirst)
    .slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="overflow-clip bg-stone">
        <div className="grid lg:ps-[max(0px,calc((100vw-80rem)/2))] lg:h-[min(50rem,calc(100svh-8rem))] lg:min-h-[36rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <HangingPendants
            set="home"
            products={products}
            className="h-[max(15.5rem,32svh)] max-h-80 lg:order-2 lg:h-full lg:max-h-none"
          />
          <div className="relative z-10 px-5 pt-1 pb-10 md:px-10 lg:self-center lg:py-12">
            <h1 className="text-[clamp(2.75rem,5.1vw,5.75rem)] leading-[1.02]">
              {t.home.heroLines.map((line, index) => (
                <span
                  key={line}
                  className="rise block"
                  style={{ "--delay": `${index * 110}ms` } as CSSProperties}
                >
                  {line}
                </span>
              ))}
            </h1>
            <div className="rise" style={{ "--delay": "360ms" } as CSSProperties}>
              <p className="mt-4 max-w-lg text-lg leading-relaxed md:mt-5 text-pretty md:text-xl">
                {t.home.lead}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/custom-preservation" className="btn btn-solid sm:whitespace-nowrap">
                  {t.home.ctaCustom}
                </Link>
                <Link to="/shop" className="btn btn-line sm:whitespace-nowrap">
                  {t.home.ctaShop}
                </Link>
              </div>
              <p className="mt-5 text-base text-foreground/75">
                {t.home.heroNote.replace("{min}", price(450))}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two experiences */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <h2 className="text-4xl md:text-5xl">{t.home.pathsEyebrow}</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <Link
              to="/custom-preservation"
              className="group flex h-full flex-col border border-border bg-card transition-[border-color] duration-500 hover:border-gold"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={plaqueWood.url}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <p className="mb-4 text-sm text-gold-deep">{t.home.pathCustomLabel}</p>
                <h3 className="text-3xl md:text-4xl">{t.home.pathCustomTitle}</h3>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                  {t.home.pathCustomBody}
                </p>
                <span className="mt-auto flex items-center gap-3 pt-8 text-sm font-medium">
                  {t.home.pathCustomCta}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <Link
              to="/shop"
              className="group flex h-full flex-col border border-border bg-card transition-[border-color] duration-500 hover:border-gold"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={jewelryTree.url}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <p className="mb-4 text-sm text-gold-deep">{t.home.pathShopLabel}</p>
                <h3 className="text-3xl md:text-4xl">{t.home.pathShopTitle}</h3>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                  {t.home.pathShopBody}
                </p>
                <span className="mt-auto flex items-center gap-3 pt-8 text-sm font-medium">
                  {t.home.pathShopCta}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured pieces */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10 md:pb-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t.home.featuredEyebrow}</p>
              <h2 className="mt-4 text-4xl md:text-5xl">{t.home.featuredTitle}</h2>
            </div>
            <Link to="/shop" className="link-line pb-1 text-sm">
              {t.home.featuredAll}
            </Link>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={index * 120}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Family keepsakes */}
      <section className="bg-stone">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <h2 className="text-4xl md:text-5xl">{t.family.homeTitle}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">{t.family.homeBody}</p>
            <Link to="/family-keepsakes" className="btn btn-solid mt-7">
              {t.family.homeCta}
            </Link>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
            {FAMILY_PIECES.map((piece, index) => (
              <li key={piece}>
                <Reveal delay={index * 80}>
                  <Link to="/family-keepsakes" hash={piece} className="group block text-center">
                    <KeepsakeDrawing
                      piece={piece}
                      className="transition-transform duration-300 group-hover:-translate-y-1"
                    />
                    <span className="mt-3 block font-serif text-xl leading-snug group-hover:text-gold-deep">
                      {t.family.items[piece].title}
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyUs />

      {/* Collections */}
      <section className="bg-navy text-background">
        <img
          src={necklaces.url}
          alt={t.home.necklacesAlt}
          width={2200}
          height={1333}
          loading="lazy"
          className="h-[56vw] max-h-[52rem] min-h-72 w-full object-cover object-bottom"
        />
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <Reveal>
            <p className="text-sm text-gold">{t.home.collectionsEyebrow}</p>
            <h2 className="mt-4 max-w-2xl text-4xl md:text-6xl">{t.home.collectionsTitle}</h2>
          </Reveal>
          <ul className="mt-14 border-t border-background/20">
            {CATEGORIES.map((category, index) => (
              <li key={category} className="border-b border-background/20">
                <Reveal delay={index * 80}>
                  {(() => {
                    const rowClass =
                      "group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto]";
                    const row = (
                      <>
                        <span className="font-serif text-3xl transition-colors duration-200 group-hover:text-gold md:text-4xl">
                          {t.categories[category].name}
                        </span>
                        <span className="col-span-2 text-sm text-background/60 md:col-span-1">
                          {t.categories[category].desc}
                        </span>
                        <span
                          className="col-start-2 row-start-1 text-sm whitespace-nowrap text-background/80 md:col-start-3"
                          dir="ltr"
                        >
                          {category === "keepsakes" ||
                          products.some((product) => product.category === category)
                            ? `${price(RANGES[category][0])}–${price(RANGES[category][1])}${category === "keepsakes" ? "+" : ""}`
                            : t.home.collectionSoon}
                        </span>
                      </>
                    );
                    return category === "keepsakes" ? (
                      <Link to="/custom-preservation" className={rowClass}>
                        {row}
                      </Link>
                    ) : (
                      <Link to="/shop" search={{ category }} className={rowClass}>
                        {row}
                      </Link>
                    );
                  })()}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
          <Reveal className="text-center">
            <p className="eyebrow">{t.home.processEyebrow}</p>
            <h2 className="mt-4 text-4xl md:text-6xl">{t.home.processTitle}</h2>
            <Sprig className="mx-auto mt-6" />
          </Reveal>
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* Studio */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">{t.home.studioEyebrow}</p>
            <h2 className="mt-4 text-4xl md:text-6xl">{t.home.studioTitle}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              {t.home.studioBody}
            </p>
            <Link to="/about" className="btn btn-line mt-9">
              {t.nav.about}
            </Link>
          </Reveal>
          <div className="grid grid-cols-5 items-end gap-4">
            <Reveal variant="img" className="col-span-3 aspect-[8/5]">
              <img
                src={mouldsFlowers.url}
                alt={t.home.studioEyebrow}
                loading="lazy"
                width={1600}
                height={1000}
                className="size-full object-cover"
              />
            </Reveal>
            <Reveal variant="img" delay={200} className="col-span-2 aspect-[3/4]">
              <img
                src={mouldsTeardrops.url}
                alt={t.home.studioEyebrow}
                loading="lazy"
                width={1200}
                height={1600}
                className="size-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final call */}
      <section className="mx-auto mt-20 max-w-7xl px-5 md:mt-28 md:px-10">
        <Reveal className="bg-turquoise-soft/45 rounded-3xl px-6 py-14 text-center md:py-20">
          <Sprig className="mx-auto text-gold-deep" />
          <h2 className="mx-auto mt-6 max-w-3xl text-5xl leading-tight text-balance md:text-7xl">
            {t.home.finalTitle}
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted-foreground">{t.home.finalBody}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/custom-preservation" className="btn btn-solid">
              {t.home.ctaCustom}
            </Link>
            <WhatsAppButton message={t.common.whatsappGreeting} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
