import { englishTexts } from "@/lib/panel-data";
import { pageHead } from "@/lib/seo";
import { AboutView } from "@/views/About";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.about.metaTitle,
    description: en.about.metaDescription,
    path: "/about",
  });
}

export default function Page() {
  return <AboutView />;
}
