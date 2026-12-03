import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: en.faq.metaTitle },
      { name: "description", content: en.faq.metaDescription },
      { property: "og:title", content: en.faq.metaTitle },
      { property: "og:description", content: en.faq.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

function Faq() {
  const { t } = useI18n();
  const f = t.faq;
  return (
    <>
      <PageHero eyebrow={f.eyebrow} title={f.title} />
      <section className="mx-auto grid max-w-6xl gap-16 px-5 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <Reveal>
          <h2 className="text-4xl">{f.faqTitle}</h2>
          <Accordion type="single" collapsible className="mt-6 border-t border-border">
            {f.items.map((item) => (
              <AccordionItem key={item.q} value={item.q} className="border-b border-border">
                <AccordionTrigger className="py-6 text-start font-serif text-2xl hover:no-underline">{item.q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <WhatsAppButton message={t.common.whatsappGreeting} className="mt-10" />
        </Reveal>
        <Reveal delay={150} className="h-fit bg-card p-8 md:p-12">
          <h2 className="text-4xl">{f.careTitle}</h2>
          <dl className="mt-8 space-y-8">
            {f.care.map((tip, index) => (
              <div key={tip.title}>
                <dt className="flex items-baseline gap-3 font-serif text-2xl">
                  <span className="text-base text-gold-deep">0{index + 1}</span>
                  {tip.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{tip.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </>
  );
}
