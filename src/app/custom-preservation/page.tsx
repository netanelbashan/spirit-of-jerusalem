import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";
import { CustomPreservationView } from "@/views/CustomPreservation";

export const metadata = pageHead({
  title: en.custom.metaTitle,
  description: en.custom.metaDescription,
  path: "/custom-preservation",
});

export default function Page() {
  return <CustomPreservationView />;
}
