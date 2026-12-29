"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useI18n } from "@/i18n";
import type { Dict } from "@/i18n/en";
import { productText, type Product } from "@/lib/catalog";
import { useProducts } from "@/lib/site-data";
import { SITE_NAME, type Locale } from "@/lib/site";

const PAGES: Record<string, keyof Dict> = {
  "/": "home",
  "/custom-preservation": "custom",
  "/family-keepsakes": "family",
  "/workshops": "workshops",
  "/shop": "shop",
  "/cart": "cart",
  "/checkout": "checkout",
  "/about": "about",
  "/faq": "faq",
  "/contact": "contact",
  "/shipping-returns": "shipping",
};

export function pageTitle(pathname: string, t: Dict, locale: Locale, products: Product[]): string {
  const path = pathname.replace(/(.)\/$/, "$1");
  const product = products.find((item) => path === `/shop/${item.slug}`);
  if (product) return `${productText(product, "name", locale)} | ${SITE_NAME}`;
  const section = PAGES[path] ? t[PAGES[path]] : undefined;
  return section && "metaTitle" in section
    ? section.metaTitle
    : `${t.common.notFoundTitle} | ${SITE_NAME}`;
}

/** Keeps the tab title in the visitor's language; the page itself arrives with the English one. */
export function PageTitle() {
  const { t, locale } = useI18n();
  const products = useProducts();
  const pathname = usePathname();
  useEffect(() => {
    const title = pageTitle(pathname, t, locale, products);
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    // Moving between pages writes the English title a moment later.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [pathname, t, locale, products]);
  return null;
}
