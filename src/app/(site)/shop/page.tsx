import { englishTexts } from "@/lib/panel-data";
import { pageHead } from "@/lib/seo";
import { ShopView } from "@/views/Shop";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.shop.metaTitle,
    description: en.shop.metaDescription,
    path: "/shop",
  });
}

export default function Page() {
  return <ShopView />;
}
