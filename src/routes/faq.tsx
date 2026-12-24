import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { QuestionList } from "@/components/site/QuestionList";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageHead({
      title: en.faq.metaTitle,
      description: en.faq.metaDescription,
      path: "/faq",
    }),
    scripts: [
      jsonLd({
        "@type": "FAQPage",
        mainEntity: en.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }),
    ],
  }),
  component: Faq,
});

function Faq() {
  const { t } = useI18n();
  const f = t.faq;
  return (
    <>
      <PageHero title={f.title} pendants="faq" />
      <section className="mx-auto mt-14 grid max-w-7xl gap-14 px-5 md:mt-20 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <Reveal>
          <h2 className="mb-6 text-4xl">{f.faqTitle}</h2>
          <QuestionList items={f.items} />
          <WhatsAppButton message={t.common.whatsappGreeting} className="mt-10" />
        </Reveal>
        <Reveal delay={150} className="h-fit rounded-3xl bg-stone p-6 md:p-10">
          <h2 className="text-4xl">{f.careTitle}</h2>
          <dl className="mt-8 space-y-8">
            {f.care.map((tip) => (
              <div key={tip.title}>
                <dt className="font-serif text-2xl">{tip.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{tip.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </>
  );
}
