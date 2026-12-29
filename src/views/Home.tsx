"use client";

import { EImg, T } from "@/components/site/T";
import Link from "next/link";
import { useProducts } from "@/lib/site-data";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { cutouts, necklacesSmall } from "@/lib/images";
import { HangingPendants } from "@/components/site/HangingPendants";
import { InsideDrop } from "@/components/site/InsideDrop";
import { KeepsakeDrawing } from "@/components/site/KeepsakeDrawing";
import { SitePiece } from "@/components/site/PieceDisplay";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { Shoreline } from "@/components/site/Shoreline";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { useText } from "@/panel/edit/Content";
import { CATEGORIES, FAMILY_PIECES, inStockFirst } from "@/lib/catalog";

/** The home page, one part at a time: the admin panel can move and hide them (src/panel/site/build.ts). */
export function HomeHero() {
  const { t } = useI18n();
  const products = useProducts();
  return (
    <section className="site-zone hero">
      <div className="relative z-10 flex w-full flex-1 flex-col px-5 hero-body md:px-10">
        <h1 className="hero-title">
          {t.home.heroLines.map((line, index) => (
            <span
              key={index}
              className="rise block"
              style={{ "--delay": `${index * 110}ms` } as CSSProperties}
            >
              <T k={`home.heroLines.${index}`} />
            </span>
          ))}
        </h1>
        <div className="rise mt-6 mb-auto" style={{ "--delay": "320ms" } as CSSProperties}>
          <div className="max-w-xl lg:max-w-[min(36rem,39vw)]">
            <p className="leading-relaxed text-pretty md:text-lg xl:text-xl">
              <T k="home.lead" />
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="/custom-preservation"
                className="btn btn-solid flex-1 px-4 sm:flex-none sm:px-7"
              >
                <T k="home.ctaCustom" />
              </Link>
              <Link href="/shop" className="btn btn-line flex-1 px-4 sm:flex-none sm:px-7">
                <T k="home.ctaShop" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <HangingPendants set="home" products={products} className="pendant-stage-fill z-20" />
      <Shoreline sea="var(--aqua)" land="var(--background)" />
    </section>
  );
}

export function HomeDoors() {
  return (
    <section className="site-zone" aria-labelledby="paths-title">
      <h2 id="paths-title" className="sr-only">
        <T k="home.pathsEyebrow" />
      </h2>
      <div className="doors mt-8 md:mt-12">
        {(
          [
            {
              to: "/custom-preservation",
              word: "home.doorCustom",
              title: "home.pathCustomTitle",
              body: "home.pathCustomBody",
              note: "",
              cta: "home.pathCustomCta",
              place: "doorCustom",
              tone: "bg-stone",
            },
            {
              to: "/shop",
              word: "home.doorShop",
              title: "home.pathShopTitle",
              body: "home.pathShopBody",
              note: "shop.photoNote",
              cta: "home.pathShopCta",
              place: "doorShop",
              tone: "bg-turquoise-soft",
            },
          ] as const
        ).map((door) => (
          <Link
            key={door.to}
            href={door.to}
            className={`door group px-5 pt-10 pb-10 md:px-10 lg:pt-12 ${door.tone}`}
          >
            <span className="door-word block">
              <T k={door.word} />
            </span>
            <SitePiece
              place={door.place}
              alt=""
              className="-mt-[3vw] aspect-[4/3] w-full lg:-mt-[1.5vw] lg:aspect-auto lg:h-[min(27vw,58svh)]"
            />
            <span className="mt-6 block max-w-md">
              <span className="block font-serif text-3xl">
                <T k={door.title} />
              </span>
              <span className="mt-2 block leading-relaxed">
                <T k={door.body} />
              </span>
              {door.note && (
                <span className="mt-2 block text-sm leading-relaxed">
                  <T k={door.note} />
                </span>
              )}
              <span className="mt-5 flex items-center gap-3 font-semibold">
                <span className="link-line">
                  <T k={door.cta} />
                </span>
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HomeFeatured() {
  const products = useProducts();
  const featured = products
    .filter((product) => product.is_featured)
    .sort(inStockFirst)
    .slice(0, 4);
  if (featured.length === 0) return null;
  return (
    <section className="site-zone mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="giant max-w-4xl">
          <T k="home.featuredTitle" />
        </h2>
        <Link href="/shop" className="btn btn-line">
          <T k="home.featuredAll" />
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
  );
}

export const HomeInside = InsideDrop;

export function HomeFamily() {
  return (
    <section className="site-zone bg-stone">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 className="giant">
            <T k="family.homeTitle" />
          </h2>
          <div>
            <p className="max-w-md text-lg leading-relaxed">
              <T k="family.homeBody" />
            </p>
            <Link href="/family-keepsakes" className="btn btn-solid mt-6">
              <T k="family.homeCta" />
            </Link>
          </div>
        </Reveal>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
          {FAMILY_PIECES.map((piece, index) => (
            <li key={piece}>
              <Reveal delay={index * 80}>
                <Link href={`/family-keepsakes#${piece}`} className="group block text-center">
                  <KeepsakeDrawing
                    piece={piece}
                    className="transition-transform duration-300 group-hover:-translate-y-1"
                  />
                  <span className="mt-3 block font-serif text-xl leading-snug group-hover:text-gold-deep">
                    <T k={`family.items.${piece}.title`} />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeCollections() {
  const { t, price, customPrices } = useI18n();
  const products = useProducts();
  /** Something can be bought or ordered in it today. */
  const isOpen = (category: (typeof CATEGORIES)[number]) =>
    category === "keepsakes" || products.some((product) => product.category === category);
  const range = (category: (typeof CATEGORIES)[number]) => {
    if (category === "keepsakes") return `${price(customPrices.min)}–${price(customPrices.max)}+`;
    const prices = products
      .filter((product) => product.category === category)
      .map((product) => product.price_ils);
    return `${price(Math.min(...prices))}–${price(Math.max(...prices))}`;
  };
  return (
    <section className="site-zone overflow-clip bg-navy text-background">
      <EImg
        k="c:img.home.necklaces"
        label="השרשראות"
        srcSet={
          useText("img.home.necklaces") === cutouts.necklaces.url
            ? `${necklacesSmall.url} ${necklacesSmall.width}w, ${cutouts.necklaces.url} ${cutouts.necklaces.width}w`
            : undefined
        }
        sizes="max(100vw, 30rem)"
        alt={t.home.necklacesAlt}
        width={cutouts.necklaces.width}
        height={cutouts.necklaces.height}
        loading="lazy"
        className="necklace-row relative z-10 h-[56vw] max-h-[52rem] min-h-72 w-full object-cover object-bottom"
      />
      <div className="mx-auto max-w-7xl px-5 pb-14 md:px-10 md:pb-20">
        <h2 className="giant max-w-5xl pt-6 lg:pt-[2vw]">
          <T k="home.collectionsTitle" />
        </h2>
        <ul className="mt-14 border-t border-background/20">
          {CATEGORIES.filter(isOpen).map((category, index) => (
            <li key={category} className="border-b border-background/20">
              <Reveal delay={index * 80}>
                {(() => {
                  const rowClass =
                    "group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_9rem]";
                  const row = (
                    <>
                      <span className="font-serif text-3xl transition-colors duration-200 group-hover:text-gold md:text-4xl">
                        <T k={`categories.${category}.name`} />
                      </span>
                      <span className="col-span-2 text-sm text-background/60 md:col-span-1">
                        <T k={`categories.${category}.desc`} />
                      </span>
                      <span
                        className="col-start-2 row-start-1 text-sm whitespace-nowrap text-background/80 md:col-start-3 md:text-end"
                        dir="ltr"
                      >
                        {range(category)}
                      </span>
                    </>
                  );
                  return category === "keepsakes" ? (
                    <Link href="/custom-preservation" className={rowClass}>
                      {row}
                    </Link>
                  ) : (
                    <Link href={`/shop?category=${category}`} className={rowClass}>
                      {row}
                    </Link>
                  );
                })()}
              </Reveal>
            </li>
          ))}
        </ul>
        {CATEGORIES.some((category) => !isOpen(category)) && (
          <p className="mt-6 text-background/80">
            <T k="home.collectionSoon" />:{" "}
            {CATEGORIES.filter((category) => !isOpen(category))
              .map((category) => t.categories[category].name)
              .join(", ")}
          </p>
        )}
      </div>
    </section>
  );
}

export function HomeProcess() {
  return (
    <section className="site-zone border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <Reveal>
          <h2 className="giant">
            <T k="home.processTitle" />
          </h2>
        </Reveal>
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </div>
    </section>
  );
}

export function HomeWorkshops() {
  const { t } = useI18n();
  return (
    <section className="site-zone overflow-clip bg-turquoise-soft/45">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-14 md:px-10 lg:self-center lg:py-20 lg:ps-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pe-16">
          <Reveal>
            <h2 className="giant text-balance">
              <T k="workshops.title" />
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">
              <T k="workshops.lead" />
            </p>
          </Reveal>
          <ul className="mt-8 border-t border-navy/25">
            {(["kits", "workshop"] as const).map((kind, index) => (
              <li key={kind} className="border-b border-navy/25">
                <Reveal delay={index * 80}>
                  <Link
                    href={kind === "kits" ? "/workshops#kits" : "/workshops?order=workshop#order"}
                    className="group flex items-center justify-between gap-6 py-5"
                  >
                    <span>
                      <span className="block font-serif text-3xl">
                        <T k={`workshops.home.${kind}.title`} />
                      </span>
                      <span className="mt-1 block text-foreground/80">
                        <T k={`workshops.home.${kind}.body`} />
                      </span>
                    </span>
                    <ArrowRight
                      className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <Reveal variant="img" className="aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
          <EImg
            k="c:img.home.workshop"
            label="תמונה"
            alt={t.workshops.materialsAlt}
            loading="lazy"
            width={1400}
            height={1069}
            className="drift drift-back size-full object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function HomeStudio() {
  const { t } = useI18n();
  return (
    <section className="site-zone mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <h2 className="giant">
            <T k="home.studioTitle" />
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            <T k="home.studioBody" />
          </p>
          <Link href="/about" className="btn btn-line mt-9">
            <T k="nav.about" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-5 items-end gap-4">
          <Reveal variant="img" className="col-span-3 aspect-[8/5]">
            <EImg
              k="c:img.home.studioWide"
              label="תמונה רחבה"
              alt={t.home.studioEyebrow}
              loading="lazy"
              width={1600}
              height={1000}
              className="size-full object-cover drift"
            />
          </Reveal>
          <Reveal variant="img" delay={200} className="col-span-2 aspect-[3/4]">
            <EImg
              k="c:img.home.studioTall"
              label="תמונה גבוהה"
              alt={t.home.studioEyebrow}
              loading="lazy"
              width={1200}
              height={1600}
              className="size-full object-cover drift drift-back"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function HomeFinal() {
  const { t } = useI18n();
  return (
    <section data-flush="sea" className="site-zone relative overflow-clip bg-aqua">
      <div className="mx-auto max-w-[100rem] px-5 pt-16 pb-10 md:px-10 md:pt-24">
        <h2 className="text-[clamp(3.75rem,12.5vw,14rem)] leading-[0.95] text-balance">
          <T k="home.finalTitle" />
        </h2>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-lg leading-relaxed md:text-xl">
            <T k="home.finalBody" />
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/custom-preservation" className="btn btn-solid">
              <T k="home.ctaCustom" />
            </Link>
            <WhatsAppButton message={t.common.whatsappGreeting} />
          </div>
        </div>
      </div>
    </section>
  );
}
