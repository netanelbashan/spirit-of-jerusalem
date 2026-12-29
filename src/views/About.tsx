"use client";

import { EImg, T } from "@/components/site/T";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { useI18n } from "@/i18n";

export function AboutView() {
  const { t } = useI18n();
  const a = t.about;
  return (
    <>
      <PageHero title={<T k="about.title" />} lead={<T k="about.lead" />} pendants="about" />
      <section className="mx-auto mt-14 grid max-w-7xl items-center gap-10 px-5 md:mt-20 md:px-10 lg:grid-cols-2 lg:gap-20">
        <Reveal variant="img" className="aspect-square">
          <EImg
            k="c:img.about.stall"
            label="הדוכן"
            alt={a.stallAlt}
            width={1200}
            height={1200}
            className="size-full object-cover drift"
          />
        </Reveal>
        <Reveal>
          {a.body.map((_, index) => (
            <p
              key={index}
              className="mb-6 font-serif text-2xl leading-relaxed md:text-3xl md:leading-relaxed"
            >
              <T k={`about.body.${index}`} />
            </p>
          ))}
        </Reveal>
      </section>

      <section className="mt-16 border-y border-border bg-card md:mt-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-10 md:py-20">
          {t.home.values.map((_, index) => (
            <Reveal key={index} delay={index * 80}>
              <h2 className="text-4xl md:text-5xl">
                <T k={`home.values.${index}.title`} />
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                <T k={`home.values.${index}.body`} />
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-5 md:mt-24 md:px-10">
        <Reveal className="grid gap-4 md:grid-cols-2 md:gap-10">
          <h2 className="giant">
            <T k="home.studioTitle" />
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            <T k="home.studioBody" />
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-[1.9fr_1fr] md:gap-6">
          <Reveal variant="img" className="aspect-[8/5] sm:aspect-auto">
            <EImg
              k="c:img.about.benchWide"
              label="תמונה רחבה"
              alt={a.benchAlts[0]}
              loading="lazy"
              width={1600}
              height={1000}
              className="size-full object-cover drift drift-back"
            />
          </Reveal>
          <Reveal variant="img" delay={100} className="aspect-[4/5]">
            <EImg
              k="c:img.about.benchTall"
              label="תמונה גבוהה"
              alt={a.benchAlts[1]}
              loading="lazy"
              width={1200}
              height={1600}
              className="size-full object-cover drift"
            />
          </Reveal>
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link href="/custom-preservation" className="btn btn-solid">
            <T k="home.ctaCustom" />
          </Link>
          <Link href="/shop" className="btn btn-line">
            <T k="home.ctaShop" />
          </Link>
        </div>
      </section>
    </>
  );
}
