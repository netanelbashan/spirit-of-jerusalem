import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { botanicalTeardrop, moulds, necklaces, plaqueWood, seaShore, shells } from "@/lib/images";
import { Sprig } from "@/components/site/Botanical";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { WhyUs } from "@/components/site/WhyUs";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { CATEGORIES } from "@/lib/catalog";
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
    <p className="px-5 py-32 text-center text-muted-foreground">{error instanceof Error ? error.message : "Something went wrong."}</p>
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

/** Moves the hero image a little slower than the page, for depth. */
function useParallax() {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      node.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.08, 60)}px, 0) scale(1.08)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

function Index() {
  const { t, price } = useI18n();
  const { data: products } = useSuspenseQuery(productsQuery);
  const featured = products.filter((product) => product.is_featured).slice(0, 4);
  const heroRef = useParallax();

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-8 pb-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-14 lg:pb-28">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1 className="mt-6 text-6xl leading-[0.98] md:text-8xl">
            <span className="block italic">{t.home.title}</span>
          </h1>
          <p className="mt-5 max-w-xl font-serif text-3xl leading-tight text-foreground/85 text-balance md:text-4xl">
            {t.home.subtitle}
          </p>
          <Sprig className="mt-8" />
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground text-pretty">{t.home.lead}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/custom-preservation" className="btn btn-solid">
              {t.home.ctaCustom}
            </Link>
            <Link to="/shop" className="btn btn-line">
              {t.home.ctaShop}
            </Link>
          </div>
        </div>
        <div className="relative order-1 lg:order-2">
          <div className="aspect-[4/5] overflow-hidden rounded-t-full bg-secondary">
            <img
              ref={heroRef}
              src={botanicalTeardrop.url}
              alt={t.home.heroAlt}
              width={1400}
              height={1750}
              fetchPriority="high"
              className="size-full scale-[1.08] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Souvenir · Forever · Love */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <Reveal>
            <p className="eyebrow text-center">{t.home.valuesEyebrow}</p>
          </Reveal>
          <div className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
            {t.home.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 160} className="text-center">
                <p className="font-serif text-sm text-gold-deep">0{index + 1}</p>
                <h2 className="mt-3 text-5xl italic md:text-6xl">{value.title}</h2>
                <p className="mx-auto mt-5 max-w-xs leading-relaxed text-muted-foreground">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Two experiences */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="eyebrow">{t.home.pathsEyebrow}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <Link
              to="/custom-preservation"
              className="group flex h-full flex-col border border-border bg-card transition-[border-color] duration-500 hover:border-gold"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img src={plaqueWood.url} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <p className="mb-4 text-sm text-gold-deep">{t.home.pathCustomLabel}</p>
                <h2 className="text-4xl md:text-5xl">{t.home.pathCustomTitle}</h2>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{t.home.pathCustomBody}</p>
                <span className="mt-auto flex items-center gap-3 pt-8 text-sm font-medium tracking-[0.12em] uppercase">
                  {t.home.pathCustomCta}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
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
                <img src={seaShore.url} alt="" loading="lazy" className="size-full object-cover object-[50%_85%] transition-transform duration-[1600ms] ease-out group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <p className="mb-4 text-sm text-gold-deep">{t.home.pathShopLabel}</p>
                <h2 className="text-4xl md:text-5xl">{t.home.pathShopTitle}</h2>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{t.home.pathShopBody}</p>
                <span className="mt-auto flex items-center gap-3 pt-8 text-sm font-medium tracking-[0.12em] uppercase">
                  {t.home.pathShopCta}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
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
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
          <Reveal>
            <p className="text-[0.72rem] tracking-[0.26em] text-gold uppercase">{t.home.collectionsEyebrow}</p>
            <h2 className="mt-4 max-w-2xl text-4xl md:text-6xl">{t.home.collectionsTitle}</h2>
          </Reveal>
          <ul className="mt-14 border-t border-background/20">
            {CATEGORIES.map((category, index) => (
              <li key={category} className="border-b border-background/20">
                <Reveal delay={index * 80}>
                  {(() => {
                    const rowClass =
                      "group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-7 md:grid-cols-[4rem_minmax(0,1.2fr)_minmax(0,1fr)_auto]";
                    const row = (
                      <>
                        <span className="hidden font-serif text-gold md:block">0{index + 1}</span>
                        <span className="font-serif text-3xl transition-all duration-700 group-hover:ps-3 group-hover:text-gold md:text-4xl">
                          {t.categories[category].name}
                        </span>
                        <span className="col-span-2 text-sm text-background/60 md:col-span-1">
                          {t.categories[category].desc}
                        </span>
                        <span
                          className="col-start-2 row-start-1 text-sm whitespace-nowrap text-background/80 md:col-start-4"
                          dir="ltr"
                        >
                          {price(RANGES[category][0])}–{price(RANGES[category][1])}
                          {category === "keepsakes" ? "+" : ""}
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

      {/* Featured pieces */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t.home.featuredEyebrow}</p>
              <h2 className="mt-4 max-w-xl text-4xl md:text-5xl">{t.home.featuredTitle}</h2>
            </div>
            <Link to="/shop" className="link-line pb-1 text-sm tracking-[0.14em] uppercase">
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

      {/* Process */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-28">
          <Reveal className="text-center">
            <p className="eyebrow">{t.home.processEyebrow}</p>
            <h2 className="mt-4 text-4xl md:text-6xl">{t.home.processTitle}</h2>
            <Sprig className="mx-auto mt-6" />
          </Reveal>
          <ol className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.home.process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 150}>
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold font-serif text-xl text-gold-deep">
                      {index + 1}
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-2xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Studio */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">{t.home.studioEyebrow}</p>
            <h2 className="mt-4 text-4xl md:text-6xl">{t.home.studioTitle}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{t.home.studioBody}</p>
            <Link to="/about" className="btn btn-line mt-9">
              {t.nav.about}
            </Link>
          </Reveal>
          <div className="grid grid-cols-5 items-end gap-4">
            <Reveal variant="img" className="col-span-3 aspect-[8/5]">
              <img src={moulds.url} alt={t.home.studioEyebrow} loading="lazy" width={1600} height={1000} className="size-full object-cover" />
            </Reveal>
            <Reveal variant="img" delay={200} className="col-span-2 aspect-[3/4]">
              <img src={shells.url} alt={t.home.studioEyebrow} loading="lazy" width={1200} height={1600} className="size-full object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final call */}
      <section className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal className="bg-turquoise-soft/45 px-6 py-20 text-center md:py-28">
          <Sprig className="mx-auto text-gold-deep" />
          <h2 className="mx-auto mt-6 max-w-3xl text-5xl leading-tight italic text-balance md:text-7xl">{t.home.finalTitle}</h2>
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
