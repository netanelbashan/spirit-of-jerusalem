"use client";

import { useI18n } from "@/i18n";
import type { TextKey } from "@/i18n/texts";
import { productText, type Product, type TextField } from "@/lib/catalog";
import type { Piece, Question } from "@/lib/site-data";
import { E, EImg, useEditing, useText } from "@/panel/edit/Content";
import { FIELDS } from "@/panel/site/fields";

/**
 * A text of the site in the visitor's language. In the admin panel's edit mode it can be clicked and
 * changed. `fill` puts numbers in place of {min}, {n}...; while editing, the marks themselves show.
 */
export function T({ k, fill }: { k: TextKey; fill?: Record<string, string> }) {
  const { locale } = useI18n();
  const editing = useEditing();
  const name = `${locale}.${k}`;
  const text = useText(name);
  if (fill && !editing)
    return (
      <>
        {Object.entries(fill).reduce((out, [mark, value]) => out.replace(`{${mark}}`, value), text)}
      </>
    );
  return <E k={`c:${name}`} multi={FIELDS[name]?.kind === "multi"} />;
}

const PRODUCT_FIELDS = {
  name: { key: "title", label: "שם המוצר" },
  description: { key: "text", label: "תיאור" },
  materials: { key: "materials", label: "חומרים" },
  care: { key: "care", label: "טיפול" },
} as const;

/** A product's text, in the visitor's language. */
export function ProductText({ product, field }: { product: Product; field: TextField }) {
  const { locale } = useI18n();
  const editing = useEditing();
  const { key, label } = PRODUCT_FIELDS[field];
  if (!product.item) return <>{productText(product, field, locale)}</>;
  return (
    <E
      k={`item:${product.item}:${key}${locale === "en" ? "En" : ""}`}
      // While editing, an empty translation shows as empty instead of borrowing the other language.
      v={editing ? product[`${field}_${locale}`] : productText(product, field, locale)}
      label={label}
      multi={field !== "name"}
    />
  );
}

/** A text of a listed piece or question. */
export function ItemText({ of, field }: { of: Piece | Question; field: "title" | "answer" }) {
  const { locale } = useI18n();
  const editing = useEditing();
  const texts = field === "answer" && "answer" in of ? of.answer : of.title;
  const other = locale === "he" ? texts.en : texts.he;
  const value = texts[locale] || (editing ? "" : other);
  if (!of.item) return <>{value}</>;
  return (
    <E
      k={`item:${of.item}:${field}${locale === "en" ? "En" : ""}`}
      v={value}
      label={field === "answer" ? "תשובה" : "answer" in of ? "שאלה" : "שם"}
      multi={field === "answer"}
    />
  );
}

export { EImg, useEditing };
