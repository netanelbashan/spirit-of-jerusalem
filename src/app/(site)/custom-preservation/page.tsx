import { englishTexts } from "@/lib/panel-data";
import { pageHead } from "@/lib/seo";
import { CustomPreservationView } from "@/views/CustomPreservation";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.custom.metaTitle,
    description: en.custom.metaDescription,
    path: "/custom-preservation",
  });
}

export default function Page() {
  return <CustomPreservationView />;
}
