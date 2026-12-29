import { englishTexts } from "@/lib/panel-data";
import { pageHead } from "@/lib/seo";
import { FamilyKeepsakesView } from "@/views/FamilyKeepsakes";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.family.metaTitle,
    description: en.family.metaDescription,
    path: "/family-keepsakes",
  });
}

export default function Page() {
  return <FamilyKeepsakesView />;
}
