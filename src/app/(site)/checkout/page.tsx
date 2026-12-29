import { englishTexts } from "@/lib/panel-data";
import { privateHead } from "@/lib/seo";
import { CheckoutView } from "@/views/Checkout";

export async function generateMetadata() {
  const en = await englishTexts();
  return privateHead(en.checkout.metaTitle, "Complete your Spirit of Jerusalem order.");
}

export default function Page() {
  return <CheckoutView />;
}
