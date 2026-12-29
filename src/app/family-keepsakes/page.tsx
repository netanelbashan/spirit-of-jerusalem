import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";
import { FamilyKeepsakesView } from "@/views/FamilyKeepsakes";

export const metadata = pageHead({
  title: en.family.metaTitle,
  description: en.family.metaDescription,
  path: "/family-keepsakes",
});

export default function Page() {
  return <FamilyKeepsakesView />;
}
