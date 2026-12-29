import { englishTexts } from "@/lib/panel-data";
import { pageHead } from "@/lib/seo";
import { ShippingReturnsView } from "@/views/ShippingReturns";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.shipping.metaTitle,
    description: en.shipping.metaDescription,
    path: "/shipping-returns",
  });
}

export default function Page() {
  return <ShippingReturnsView />;
}
