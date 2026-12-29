import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

interface PageHead {
  title: string;
  description: string;
  /** The page's address without the domain, like "/shop". */
  path: string;
  /** A 1200 by 630 picture, shown when the page's link is shared. */
  image?: string;
  imageAlt?: string;
  /** Other sizes than 1200 by 630, or null when it is not known. */
  imageSize?: { width: number; height: number } | null;
}

/** The full public address of a page or file. */
export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** Search and link-preview tags for a public page. */
export function pageHead({
  title,
  description,
  path,
  image = "/images/share-pieces.jpg",
  imageAlt = "Resin pendants with Jerusalem stone, sea colours and dried flowers",
  imageSize = { width: 1200, height: 630 },
}: PageHead): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: absoluteUrl(path),
      images: [{ url: absoluteUrl(image), alt: imageAlt, ...imageSize }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Pages that hold the visitor's own bag or order: never in search results. */
export const privateHead = (title: string, description: string): Metadata => ({
  title: { absolute: title },
  description,
  openGraph: { type: "website", siteName: SITE_NAME, title, description },
  twitter: { card: "summary" },
  robots: { index: false },
});

/** Structured data for search engines. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data });
  return (
    <script
      type="application/ld+json"
      // "<" is escaped, so text from the panel can never close the script tag.
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#studio`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: absoluteUrl("/images/logo-round.jpg"),
  telephone: "+972-50-678-2192",
};
