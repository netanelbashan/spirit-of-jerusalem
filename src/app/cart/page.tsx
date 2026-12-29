import { en } from "@/i18n/en";
import { privateHead } from "@/lib/seo";
import { CartView } from "@/views/Cart";

export const metadata = privateHead(
  en.cart.metaTitle,
  "Review the pieces in your Spirit of Jerusalem shopping bag.",
);

export default function Page() {
  return <CartView />;
}
