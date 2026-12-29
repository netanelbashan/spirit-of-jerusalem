import { englishTexts } from "@/lib/panel-data";
import { pageHead } from "@/lib/seo";
import { WorkshopsView } from "@/views/Workshops";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.workshops.metaTitle,
    description: en.workshops.metaDescription,
    path: "/workshops",
    image: "/images/share-workshops.jpg",
    imageAlt: "Flowers, shells and Jerusalem stone curing in resin moulds",
  });
}

export default function Page() {
  return <WorkshopsView />;
}
