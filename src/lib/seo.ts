import { SITE_NAME, SITE_URL } from "./site";

interface PageHead {
  title: string;
  description: string;
  /** The page's address without the domain, like "/shop". */
  path: string;
  /** A 1200 by 630 picture in public/images, shown when the page's link is shared. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "product";
}

/** The full public address of a page or file. */
export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** Search and link-preview tags for a public page. The canonical link also puts it in the sitemap. */
export function pageHead({
  title,
  description,
  path,
  image = "share-pieces.jpg",
  imageAlt = "Resin pendants with Jerusalem stone, sea colours and dried flowers",
  type = "website",
}: PageHead) {
  const picture = absoluteUrl(`/images/${image}`);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: absoluteUrl(path) },
      { property: "og:image", content: picture },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(path) }],
  };
}

/** Structured data for search engines. */
export function jsonLd(data: Record<string, unknown>) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", ...data }),
  };
}

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#studio`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: absoluteUrl("/images/logo-round.jpg"),
  telephone: "+972-50-678-2192",
};
