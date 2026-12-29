import { en } from "@/i18n/en";
import { privateHead } from "@/lib/seo";
import { CheckoutView } from "@/views/Checkout";

export const metadata = privateHead(
  en.checkout.metaTitle,
  "Complete your Spirit of Jerusalem order.",
);

export default function Page() {
  return <CheckoutView />;
}
