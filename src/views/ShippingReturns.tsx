"use client";

import { T } from "@/components/site/T";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";

export function ShippingReturnsView() {
  const { t } = useI18n();
  const s = t.shipping;
  return (
    <>
      <PageHero
        title={<T k="shipping.title" />}
        lead={<T k="shipping.lead" />}
        pendants="shipping"
      />
      <section className="mx-auto mt-14 max-w-7xl px-5 md:mt-20 md:px-10">
        <dl className="border-t border-border">
          {s.sections.map((_, index) => (
            <Reveal
              key={index}
              delay={index * 100}
              className="grid gap-2 border-b border-border py-8 sm:grid-cols-[18rem_minmax(0,40rem)]"
            >
              <dt className="font-serif text-2xl">
                <T k={`shipping.sections.${index}.title`} />
              </dt>
              <dd className="leading-relaxed text-muted-foreground">
                <T k={`shipping.sections.${index}.body`} />
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-10 font-serif text-2xl">
          <T k="shipping.help" />
        </p>
        <WhatsAppButton message={t.common.whatsappGreeting} className="mt-6" />
      </section>
    </>
  );
}
