import type { Locale } from "./site";

export const CATEGORIES = [
  "jewelry",
  "bookmarks",
  "coasters",
  "home-judaica",
  "keepsakes",
] as const;
export type Category = (typeof CATEGORIES)[number];

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

/** Family keepsakes, in page order. Also used in links that preselect the inquiry form. */
export const FAMILY_PIECES = ["hair", "teeth", "trip", "ultrasound"] as const;
export type FamilyPiece = (typeof FAMILY_PIECES)[number];

/** Craft kits by who they are for, and everything the workshop page takes requests for. */
export const KIT_SIZES = ["solo", "couple", "group"] as const;
export type KitSize = (typeof KIT_SIZES)[number];
export const ORDER_KINDS = [...KIT_SIZES, "workshop"] as const;
export type OrderKind = (typeof ORDER_KINDS)[number];

/** What a piece can be fitted with instead of its regular chain or hooks, and what that adds in shekels. */
export const UPGRADES = ["silver", "gold"] as const;
export type Upgrade = (typeof UPGRADES)[number];
/** The panel can change these: price.necklace and price.earrings in src/panel/site/fields.ts. */
export const UPGRADE_ILS = { necklace: 200, earrings: 70 } as const;
export type PieceKind = keyof typeof UPGRADE_ILS;

/** Where custom pieces start, and where most of them end. The panel can change these; the FAQ and form
    ranges repeat them. */
export const CUSTOM_PRICES = { min: 550, max: 1500 } as const;

/** What the panel calls the categories and kinds; whoever adds a product writes these words. */
export const CATEGORY_NAMES: Record<Category, string> = {
  jewelry: "תכשיטים",
  bookmarks: "סימניות",
  coasters: "תחתיות ומגשים",
  "home-judaica": "בית ויודאיקה",
  keepsakes: "מזכרות",
};
export const KIND_NAMES: Record<PieceKind, string> = { necklace: "שרשרת", earrings: "עגילים" };

export interface Product {
  /** Its number in the admin panel, when it comes from there. */
  item?: number;
  id: string;
  slug: string;
  category: string;
  /** Pieces with a kind can be upgraded. */
  kind?: PieceKind;
  /** What silver or gold adds, in shekels. */
  upgrade_ils?: number;
  name_en: string;
  name_he: string;
  description_en: string;
  description_he: string;
  materials_en: string;
  materials_he: string;
  care_en: string;
  care_he: string;
  price_ils: number;
  stock: number;
  images: string[];
  is_featured: boolean;
}

export type TextField = "name" | "description" | "materials" | "care";

/** A text falls back to the other language when a translation has not been written yet. */
export function productText(product: Product, field: TextField, locale: Locale): string {
  const he = product[`${field}_he`];
  const en = product[`${field}_en`];
  const [mine, other] = locale === "he" ? [he, en] : [en, he];
  return mine.trim() !== "" ? mine : other;
}

export interface CartLine {
  productId: string;
  quantity: number;
  upgrade?: Upgrade;
}

type Priced = Pick<Product, "price_ils" | "kind" | "upgrade_ils">;

/** One piece with its chosen upgrade, in shekels. */
export const unitPrice = (product: Priced, upgrade?: Upgrade) =>
  product.price_ils +
  (upgrade && product.kind ? (product.upgrade_ils ?? UPGRADE_ILS[product.kind]) : 0);

/** Bag total in shekels, counting only pieces still listed and never more than the stock. */
export function cartTotal(
  lines: CartLine[],
  products: Pick<Product, "id" | "price_ils" | "kind" | "upgrade_ils" | "stock">[],
): number {
  return lines.reduce((sum, line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) return sum;
    return sum + unitPrice(product, line.upgrade) * Math.min(line.quantity, product.stock);
  }, 0);
}

/** Sort helper: pieces that can be bought come before sold-out ones; otherwise order is kept. */
export function inStockFirst(a: Pick<Product, "stock">, b: Pick<Product, "stock">): number {
  return Number(b.stock > 0) - Number(a.stock > 0);
}
