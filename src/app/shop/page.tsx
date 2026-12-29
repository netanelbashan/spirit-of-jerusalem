import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";
import { ShopView } from "@/views/Shop";

export const metadata = pageHead({
  title: en.shop.metaTitle,
  description: en.shop.metaDescription,
  path: "/shop",
});

export default function Page() {
  return <ShopView />;
}
