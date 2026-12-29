import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";
import { ShippingReturnsView } from "@/views/ShippingReturns";

export const metadata = pageHead({
  title: en.shipping.metaTitle,
  description: en.shipping.metaDescription,
  path: "/shipping-returns",
});

export default function Page() {
  return <ShippingReturnsView />;
}
