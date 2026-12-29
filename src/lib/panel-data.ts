import "server-only";
import { cache } from "react";
import { PRODUCTS } from "@/data/products";
import { PIECES_SHOWN } from "@/data/pieces";
import { en } from "@/i18n/en";
import { he } from "@/i18n/he";
import { withContent } from "@/i18n/texts";
import { num, str, type Item } from "@/panel/lib/content";
import { siteContent, siteItem, siteItems, siteType } from "@/panel/lib/site";
import { CATEGORY_NAMES, KIND_NAMES, UPGRADE_ILS, type PieceKind, type Product } from "./catalog";
import type { SiteData } from "./site-data";

/** What the site shows, as it stands in the admin panel. The files in src/data are the starting point. */

/** The English texts, which is what search engines and link previews get. */
export const englishTexts = cache(async () => withContent(en, "en", await siteContent()));

const keyOf = <Key extends string>(names: Record<Key, string>, value: unknown) =>
  (Object.keys(names) as Key[]).find((key) => names[key] === str(value).trim() || key === value);

const upgradePrice = (content: Record<string, string>, kind: PieceKind) => {
  const written = content[`price.${kind}`] ?? "";
  return /^\d+$/.test(written.trim()) ? Number(written) : UPGRADE_ILS[kind];
};

function toProduct({ id, slug, data }: Item, content: Record<string, string>): Product {
  const kind = keyOf(KIND_NAMES, data["kind"]);
  return {
    item: id,
    // Bags already saved in visitors' browsers hold the first products' original ids.
    id: PRODUCTS.find((product) => product.slug === slug)?.id ?? `item-${id}`,
    slug,
    category: keyOf(CATEGORY_NAMES, data["category"]) ?? "jewelry",
    ...(kind && { kind, upgrade_ils: upgradePrice(content, kind) }),
    name_he: str(data["title"]),
    name_en: str(data["titleEn"]),
    description_he: str(data["text"]),
    description_en: str(data["textEn"]),
    materials_he: str(data["materials"]),
    materials_en: str(data["materialsEn"]),
    care_he: str(data["care"]),
    care_en: str(data["careEn"]),
    price_ils: num(data["price"]),
    stock: Math.max(0, num(data["stock"])),
    images: [data["image"], data["image2"], data["image3"]].map(str).filter(Boolean),
    is_featured: str(data["featured"]).trim() === "כן",
  };
}

/** One product. Whoever is signed in to the panel also sees one that is not published yet. */
export async function getProduct(slug: string): Promise<Product | undefined> {
  if (!(await siteType("shop"))) return PRODUCTS.find((product) => product.slug === slug);
  const item = await siteItem("shop", slug);
  return item && toProduct(item, await siteContent());
}

export const getSiteData = cache(async (): Promise<SiteData> => {
  const [content, shop, pieces, faq] = await Promise.all([
    siteContent(),
    siteType("shop"),
    siteType("pieces"),
    siteType("faq"),
  ]);
  return {
    products: shop ? (await siteItems("shop")).map((item) => toProduct(item, content)) : PRODUCTS,
    pieces: pieces
      ? (await siteItems("pieces")).map(({ id, data }) => ({
          item: id,
          title: { he: str(data["title"]), en: str(data["titleEn"]) },
          image: str(data["image"]),
        }))
      : PIECES_SHOWN,
    questions: faq
      ? (await siteItems("faq")).map(({ id, data }) => ({
          item: id,
          title: { he: str(data["title"]), en: str(data["titleEn"]) },
          answer: { he: str(data["answer"]), en: str(data["answerEn"]) },
        }))
      : en.faq.items.map(({ q, a }, index) => ({
          title: { he: he.faq.items[index]?.q ?? q, en: q },
          answer: { he: he.faq.items[index]?.a ?? a, en: a },
        })),
  };
});
