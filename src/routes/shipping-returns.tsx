import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/shipping-returns")({
  head: () =>
    pageHead({
      title: en.shipping.metaTitle,
      description: en.shipping.metaDescription,
      path: "/shipping-returns",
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
            <Reveal
              key={section.title}
              delay={index * 100}
              className="grid gap-2 border-b border-border py-8 sm:grid-cols-[18rem_minmax(0,40rem)]"
            >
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
