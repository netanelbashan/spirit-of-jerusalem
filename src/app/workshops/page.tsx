import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";
import { WorkshopsView } from "@/views/Workshops";

export const metadata = pageHead({
  title: en.workshops.metaTitle,
  description: en.workshops.metaDescription,
  path: "/workshops",
  image: "/images/share-workshops.jpg",
  imageAlt: "Flowers, shells and Jerusalem stone curing in resin moulds",
});

export default function Page() {
  return <WorkshopsView />;
}
