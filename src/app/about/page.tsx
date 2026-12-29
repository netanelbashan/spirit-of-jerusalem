import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";
import { AboutView } from "@/views/About";

export const metadata = pageHead({
  title: en.about.metaTitle,
  description: en.about.metaDescription,
  path: "/about",
});

export default function Page() {
  return <AboutView />;
}
