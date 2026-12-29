"use client";

import { T } from "@/components/site/T";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { asRow, QuestionList } from "@/components/site/QuestionList";
import { useI18n } from "@/i18n";
import { useQuestions } from "@/lib/site-data";

export function FaqView() {
  const { t } = useI18n();
  const f = t.faq;
  return (
    <>
      <PageHero title={<T k="faq.title" />} pendants="faq" />
      <section className="mx-auto mt-14 grid max-w-7xl gap-14 px-5 md:mt-20 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <Reveal>
          <h2 className="mb-6 text-4xl">
            <T k="faq.faqTitle" />
          </h2>
          <QuestionList items={useQuestions().map(asRow)} />
          <WhatsAppButton message={t.common.whatsappGreeting} className="mt-10" />
        </Reveal>
        <Reveal delay={150} className="h-fit rounded-3xl bg-stone p-6 md:p-10">
          <h2 className="text-4xl">
            <T k="faq.careTitle" />
          </h2>
          <dl className="mt-8 space-y-8">
            {f.care.map((_, index) => (
              <div key={index}>
                <dt className="font-serif text-2xl">
                  <T k={`faq.care.${index}.title`} />
                </dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">
                  <T k={`faq.care.${index}.body`} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </>
  );
}
