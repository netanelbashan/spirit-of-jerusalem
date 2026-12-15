import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";

export const Route = createFileRoute("/shipping-returns")({
  head: () => ({
    meta: [
      { title: en.shipping.metaTitle },
      { name: "description", content: en.shipping.metaDescription },
      { property: "og:title", content: en.shipping.metaTitle },
      { property: "og:description", content: en.shipping.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShippingReturns,
});

function ShippingReturns() {
  const { t } = useI18n();
  const s = t.shipping;
  return (
    <>
      <PageHero title={s.title} lead={s.lead} pendants="shipping" />
      <section className="mx-auto mt-14 max-w-7xl px-5 md:mt-20 md:px-10">
        <dl className="border-t border-border">
          {s.sections.map((section, index) => (
            <Reveal key={section.title} delay={index * 100} className="grid gap-2 border-b border-border py-8 sm:grid-cols-[18rem_minmax(0,40rem)]">
              <dt className="font-serif text-2xl">{section.title}</dt>
              <dd className="leading-relaxed text-muted-foreground">{section.body}</dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-10 font-serif text-2xl">{s.help}</p>
        <WhatsAppButton message={t.common.whatsappGreeting} className="mt-6" />
      </section>
    </>
  );
}
