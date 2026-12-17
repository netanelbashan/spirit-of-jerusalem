import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Stamp } from "@/components/site/Drop";
import { KitDrawing } from "@/components/site/KitDrawing";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { WorkshopForm } from "@/components/site/WorkshopForm";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { KIT_SIZES, ORDER_KINDS, type OrderKind } from "@/lib/catalog";
import { workshopTable } from "@/lib/images";

export const Route = createFileRoute("/workshops")({
  validateSearch: (search: Record<string, unknown>): { order?: OrderKind } => {
    const order = ORDER_KINDS.find((item) => item === search["order"]);
    return order ? { order } : {};
  },
  head: () => ({
    meta: [
      { title: en.workshops.metaTitle },
      { name: "description", content: en.workshops.metaDescription },
      { property: "og:title", content: en.workshops.metaTitle },
      { property: "og:description", content: en.workshops.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Workshops,
});

function Workshops() {
  const { t } = useI18n();
  const w = t.workshops;
  const { order: linked } = Route.useSearch();
  const [order, setOrder] = useState(linked);
  useEffect(() => {
    if (linked) setOrder(linked);
  }, [linked]);

  // Also sets the choice directly, for a second click on the link the address already shows.
  const orderLink = (kind: OrderKind, label: string, className: string) => (
    <Link
      to="/workshops"
      search={{ order: kind }}
      hash="order"
      onClick={() => setOrder(kind)}
      className={className}
    >
      {label}
    </Link>
  );

  return (
    <>
      <PageHero title={w.title} lead={w.lead} pendants="workshops">
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#kits" className="btn btn-solid">
            {w.ctaKit}
          </a>
          {orderLink("workshop", w.ctaWorkshop, "btn btn-line")}
        </div>
      </PageHero>

      {/* Kits for home */}
      <section id="kits" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-14 md:px-10 md:py-20">
        <Reveal className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 className="giant text-balance">{w.kitsTitle}</h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{w.kitsBody}</p>
        </Reveal>
        <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {KIT_SIZES.map((size, index) => (
            <li key={size}>
              <Reveal delay={index * 80} className="flex h-full flex-col">
                <div className="bg-turquoise-soft/60 px-6 py-8 lg:px-10">
                  <KitDrawing size={size} className="mx-auto max-w-80" />
                </div>
                <h3 className="mt-6 text-3xl">{w.orders[size]}</h3>
                <p className="mt-3 mb-6 leading-relaxed text-muted-foreground">{w.kits[size]}</p>
                {orderLink(size, w.kitCtas[size], "btn btn-line mt-auto self-start")}
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-muted-foreground">{w.drawingNote}</p>
      </section>

      {/* Workshops */}
      <section className="overflow-clip bg-navy text-background">
        <div className="grid lg:grid-cols-2">
          <Reveal variant="img" className="aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]">
            <img
              src={workshopTable.url}
              alt={w.workshopAlt}
              loading="lazy"
              width={1400}
              height={1400}
              className="drift size-full object-cover"
            />
          </Reveal>
          <div className="px-5 py-14 md:px-10 lg:self-center lg:px-16 lg:py-20">
            <Reveal className="max-w-xl">
              <h2 className="giant text-balance">{w.workshopTitle}</h2>
              {w.workshopBody.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-lg leading-relaxed text-background/85">
                  {paragraph}
                </p>
              ))}
              <div className="mt-8">{orderLink("workshop", w.ctaWorkshop, "btn btn-light")}</div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How ordering works */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
        <Reveal>
          <h2 className="text-4xl md:text-5xl">{w.stepsTitle}</h2>
        </Reveal>
        <ol className="mt-8 border-t border-border">
          {w.steps.map((step, index) => (
            <li key={step.title} className="border-b border-border">
              <Reveal className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-6 md:grid-cols-[4rem_1fr_1.4fr] md:items-baseline">
                <span className="font-serif text-3xl text-gold-deep">{index + 1}</span>
                <h3 className="text-2xl md:text-3xl">{step.title}</h3>
                <p className="col-start-2 leading-relaxed text-muted-foreground md:col-start-3">
                  {step.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Order request */}
      <section
        id="order"
        data-flush="sand"
        className="scroll-mt-16 border-t border-border bg-stone"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl text-balance md:text-5xl">{w.formTitle}</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed">{w.formIntro}</p>
            <WhatsAppButton message={w.waMessage} className="mt-7" />
            <Stamp className="mt-16 hidden size-44 -rotate-12 text-gold-deep lg:block" />
          </Reveal>
          <WorkshopForm order={order} onOrderChange={setOrder} />
        </div>
      </section>
    </>
  );
}
