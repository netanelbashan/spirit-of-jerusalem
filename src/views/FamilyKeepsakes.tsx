"use client";

import { EImg, T } from "@/components/site/T";
import Link from "next/link";
import { KeepsakeDrawing } from "@/components/site/KeepsakeDrawing";
import { PageHero } from "@/components/site/PageHero";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { FAMILY_PIECES } from "@/lib/catalog";

export function FamilyKeepsakesView() {
  const { t } = useI18n();
  const f = t.family;
  return (
    <>
      <PageHero title={<T k="family.title" />} lead={<T k="family.lead" />} pendants="family">
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/custom-preservation#inquiry" className="btn btn-solid">
            <T k="family.cta" />
          </Link>
          <WhatsAppButton message={f.waMessage} />
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
          {FAMILY_PIECES.map((piece, index) => {
            return (
              <li key={piece} id={piece} className="scroll-mt-28">
                <Reveal delay={(index % 2) * 80} className="flex h-full flex-col">
                  <div className="flex justify-center bg-aqua px-6 py-8">
                    <KeepsakeDrawing piece={piece} className="max-w-64" />
                  </div>
                  <h2 className="mt-6 text-3xl md:text-4xl">
                    <T k={`family.items.${piece}.title`} />
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed">
                    <T k={`family.items.${piece}.body`} />
                  </p>
                  <dl className="mt-5 space-y-4 border-t border-border pt-5">
                    <div>
                      <dt className="font-semibold">
                        <T k="family.ideasLabel" />
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        <T k={`family.items.${piece}.ideas`} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold">
                        <T k="family.keepLabel" />
                      </dt>
                      <dd className="mt-1 leading-relaxed text-muted-foreground">
                        <T k={`family.items.${piece}.keep`} />
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-auto pt-6">
                    <Link
                      href={`/custom-preservation?piece=${piece}#inquiry`}
                      className="btn btn-line"
                    >
                      <T k={`family.items.${piece}.cta`} />
                    </Link>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <p className="mt-12 text-muted-foreground">
          <T k="family.drawingNote" />
        </p>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <h2 className="text-4xl md:text-5xl">
              <T k="family.benchTitle" />
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
              <T k="family.benchBody" />
            </p>
          </Reveal>
          <div className="grid grid-cols-[1.5fr_1fr] gap-4 md:gap-6">
            <Reveal variant="img">
              <EImg
                k="c:img.family.benchWide"
                label="תמונה רחבה"
                alt={f.benchAlts[0]}
                loading="lazy"
                width={1088}
                height={725}
                className="size-full object-cover drift"
              />
            </Reveal>
            <Reveal variant="img" delay={100} className="aspect-[4/5]">
              <EImg
                k="c:img.family.benchTall"
                label="תמונה גבוהה"
                alt={f.benchAlts[1]}
                loading="lazy"
                width={1200}
                height={1500}
                className="size-full object-cover drift drift-back"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-10 md:pt-20">
        <Reveal>
          <h2 className="mb-10 text-4xl md:text-5xl">
            <T k="home.processTitle" />
          </h2>
        </Reveal>
        <ProcessSteps />
        <Link href="/custom-preservation#inquiry" className="btn btn-solid mt-12">
          <T k="family.cta" />
        </Link>
      </section>
    </>
  );
}
