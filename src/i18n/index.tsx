"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { formatPrice, type Currency, type Locale } from "@/lib/site";
import { CUSTOM_PRICES } from "@/lib/catalog";
import { useEditing, useText } from "@/panel/edit/Content";
import { SHOT } from "@/panel/lib/zones";
import { en, type Dict } from "./en";
import { he } from "./he";
import { withContent } from "./texts";

const STORAGE_KEY = "soj-preferences";

interface I18nValue {
  locale: Locale;
  currency: Currency;
  t: Dict;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  setCurrency: (currency: Currency) => void;
  price: (ils: number) => string;
  /** Where custom pieces start and where most of them end, in shekels. */
  customPrices: { min: number; max: number };
}

const I18nContext = createContext<I18nValue | null>(null);

const shekels = (text: string, usual: number) => (/^\d+$/.test(text.trim()) ? Number(text) : usual);

/** `changed` holds the texts that were changed in the admin panel, by their full path. */
export function I18nProvider({
  changed,
  children,
}: {
  changed: Record<string, string>;
  children: ReactNode;
}) {
  const editing = useEditing();
  const min = shekels(useText("price.customMin"), CUSTOM_PRICES.min);
  const max = shekels(useText("price.customMax"), CUSTOM_PRICES.max);
  const dicts = useMemo(
    () => ({ en: withContent(en, "en", changed), he: withContent(he, "he", changed) }),
    [changed],
  );
  // The server always renders English/ILS; the visitor's saved choice is applied after hydration.
  const [locale, setLocaleState] = useState<Locale>("en");
  const [currency, setCurrencyState] = useState<Currency>("ILS");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Record<
        string,
        unknown
      >;
      if (saved["locale"] === "he" || saved["locale"] === "en") setLocaleState(saved["locale"]);
      // The admin panel is in Hebrew, so the site opens in Hebrew there until a language is picked.
      else if (editing || window.name === SHOT) setLocaleState("he");
      if (saved["currency"] === "USD" || saved["currency"] === "ILS")
        setCurrencyState(saved["currency"]);
    } catch {
      // ignore unreadable preferences
    }
  }, [editing]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "he" ? "rtl" : "ltr";
  }, [locale]);

  const persist = useCallback((next: { locale: Locale; currency: Currency }) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable
    }
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      currency,
      t: dicts[locale],
      dir: locale === "he" ? "rtl" : "ltr",
      setLocale: (next) => {
        setLocaleState(next);
        persist({ locale: next, currency });
      },
      setCurrency: (next) => {
        setCurrencyState(next);
        persist({ locale, currency: next });
      },
      price: (ils) => formatPrice(ils, currency),
      customPrices: { min, max },
    }),
    [locale, currency, persist, dicts, min, max],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
