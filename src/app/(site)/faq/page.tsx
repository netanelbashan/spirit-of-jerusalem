import { englishTexts, getSiteData } from "@/lib/panel-data";
import { JsonLd, pageHead } from "@/lib/seo";
import { FaqView } from "@/views/Faq";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.faq.metaTitle,
    description: en.faq.metaDescription,
    path: "/faq",
  });
}

export default async function Page() {
  const { questions } = await getSiteData();
  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: questions.map(({ title, answer }) => ({
            "@type": "Question",
            name: title.en || title.he,
            acceptedAnswer: { "@type": "Answer", text: answer.en || answer.he },
          })),
        }}
      />
      <FaqView />
    </>
  );
}
