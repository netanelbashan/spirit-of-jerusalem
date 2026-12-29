"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { formatPrice, type Currency, type Locale } from "@/lib/site";
import { en, type Dict } from "./en";
import { he } from "./he";

const DICTS: Record<Locale, Dict> = { en, he };
const STORAGE_KEY = "soj-preferences";

interface I18nValue {
  locale: Locale;
  currency: Currency;
  t: Dict;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  setCurrency: (currency: Currency) => void;
  price: (ils: number) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // The server always renders English/ILS; the visitor's saved choice is applied after hydration.
  const [locale, setLocaleState] = useState<Locale>("en");
  const [currency, setCurrencyState] = useState<Currency>("ILS");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Record<string, unknown>;
      if (saved["locale"] === "he" || saved["locale"] === "en") setLocaleState(saved["locale"]);
      if (saved["currency"] === "USD" || saved["currency"] === "ILS") setCurrencyState(saved["currency"]);
    } catch {
      // ignore unreadable preferences
    }
  }, []);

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
      t: DICTS[locale],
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
    }),
    [locale, currency, persist],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
