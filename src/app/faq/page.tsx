import { en } from "@/i18n/en";
import { JsonLd, pageHead } from "@/lib/seo";
import { FaqView } from "@/views/Faq";

export const metadata = pageHead({
  title: en.faq.metaTitle,
  description: en.faq.metaDescription,
  path: "/faq",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: en.faq.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <FaqView />
    </>
  );
}
