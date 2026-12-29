import { en } from "@/i18n/en";
import { pageHead } from "@/lib/seo";
import { ContactView } from "@/views/Contact";

export const metadata = pageHead({
  title: en.contact.metaTitle,
  description: en.contact.metaDescription,
  path: "/contact",
});

export default function Page() {
  return <ContactView />;
}
