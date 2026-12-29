import { en } from "@/i18n/en";
import { absoluteUrl, JsonLd, ORGANIZATION, pageHead } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";
import { HomeView } from "@/views/Home";

export const metadata = pageHead({
  title: en.home.metaTitle,
  description: en.home.metaDescription,
  path: "/",
  image: "/images/logo-round.jpg",
  imageAlt: "Spirit of Jerusalem logo",
  imageSize: { width: 840, height: 840 },
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            ORGANIZATION,
            {
              "@type": "WebSite",
              name: SITE_NAME,
              url: absoluteUrl("/"),
              publisher: { "@id": ORGANIZATION["@id"] },
            },
          ],
        }}
      />
      <HomeView />
    </>
  );
}
