import type { Locale } from "./site";

export const CATEGORIES = ["jewelry", "bookmarks", "coasters", "home-judaica", "keepsakes"] as const;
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

export interface Product {
  id: string;
  slug: string;
  category: string;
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

export const PRODUCT_COLUMNS =
  "id, slug, category, name_en, name_he, description_en, description_he, materials_en, materials_he, care_en, care_he, price_ils, stock, images, is_featured";

type TextField = "name" | "description" | "materials" | "care";

/** Hebrew text falls back to English when a translation has not been written yet. */
export function productText(product: Product, field: TextField, locale: Locale): string {
  const he = product[`${field}_he`];
  const en = product[`${field}_en`];
  return locale === "he" && he.trim() !== "" ? he : en;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

/** Bag total in shekels, counting only pieces still listed and never more than the stock. */
export function cartTotal(lines: CartLine[], products: Pick<Product, "id" | "price_ils" | "stock">[]): number {
  return lines.reduce((sum, line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) return sum;
    return sum + product.price_ils * Math.min(line.quantity, product.stock);
  }, 0);
}

/** Sort helper: pieces that can be bought come before sold-out ones; otherwise order is kept. */
export function inStockFirst(a: Pick<Product, "stock">, b: Pick<Product, "stock">): number {
  return Number(b.stock > 0) - Number(a.stock > 0);
}
