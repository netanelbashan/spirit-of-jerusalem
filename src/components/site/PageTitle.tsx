import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { PRODUCTS } from "@/data/products";
import { useI18n } from "@/i18n";
import type { Dict } from "@/i18n/en";
import { productText } from "@/lib/catalog";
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

export function pageTitle(pathname: string, t: Dict, locale: Locale): string {
  const path = pathname.replace(/(.)\/$/, "$1");
  const product = PRODUCTS.find((item) => path === `/shop/${item.slug}`);
  if (product) return `${productText(product, "name", locale)} | ${SITE_NAME}`;
  const section = PAGES[path] ? t[PAGES[path]] : undefined;
  return section && "metaTitle" in section
    ? section.metaTitle
    : `${t.common.notFoundTitle} | ${SITE_NAME}`;
}

/** Keeps the tab title in the visitor's language; the built page has the English one. */
export function PageTitle() {
  const { t, locale } = useI18n();
  // Runs again when the router finishes loading, because it writes the English title then.
  const { pathname, status } = useRouterState({
    select: (state) => ({ pathname: state.location.pathname, status: state.status }),
    structuralSharing: true,
  });
  useEffect(() => {
    document.title = pageTitle(pathname, t, locale);
  }, [pathname, status, t, locale]);
  return null;
}
