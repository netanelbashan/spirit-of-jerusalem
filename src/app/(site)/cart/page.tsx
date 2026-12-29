import { englishTexts } from "@/lib/panel-data";
import { privateHead } from "@/lib/seo";
import { CartView } from "@/views/Cart";

export async function generateMetadata() {
  const en = await englishTexts();
  return privateHead(
    en.cart.metaTitle,
    "Review the pieces in your Spirit of Jerusalem shopping bag.",
  );
}

export default function Page() {
  return <CartView />;
}
