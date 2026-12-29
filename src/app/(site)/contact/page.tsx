import { englishTexts } from "@/lib/panel-data";
import { pageHead } from "@/lib/seo";
import { ContactView } from "@/views/Contact";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.contact.metaTitle,
    description: en.contact.metaDescription,
    path: "/contact",
  });
}

export default function Page() {
  return <ContactView />;
}
