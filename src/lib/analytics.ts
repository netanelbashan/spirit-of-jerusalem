import { SITE_URL } from "./site";

/** The studio's Google Analytics property. */
const MEASUREMENT_ID = "G-V16TDLXBXN";
const STORAGE_KEY = "soj-analytics";

export type Consent = "granted" | "denied" | null;
/** What a visitor sent the studio on WhatsApp. */
export type Lead = "order" | "custom" | "workshop" | "contact";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  [disabled: `ga-disable-${string}`]: boolean;
};

const listeners = new Set<() => void>();
let started = false;
/** What reports say about the current page; Google would otherwise read the raw address itself. */
let page: { page_location: string; page_title: string; page_referrer: string } | undefined;

/** Only the public site is measured, so previews and local work stay out of the reports. */
export const isMeasured = () =>
  typeof window !== "undefined" && window.location.hostname === new URL(SITE_URL).hostname;

export function readConsent(): Consent {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch {
    // Storage unavailable: nothing can be remembered, so don't measure and don't keep asking.
    return "denied";
  }
}

export function onConsentChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Saves the visitor's choice; null asks again. Refusing also removes Google's cookies. */
export function setConsent(consent: Consent) {
  try {
    if (consent) localStorage.setItem(STORAGE_KEY, consent);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage unavailable
  }
  if (consent !== "granted") {
    (window as unknown as AnalyticsWindow)[`ga-disable-${MEASUREMENT_ID}`] = true;
    for (const cookie of document.cookie.split("; ")) {
      const name = cookie.split("=")[0] ?? "";
      if (!/^_ga(_|$)/.test(name)) continue;
      for (const domain of ["", `; domain=.${window.location.hostname}`])
        document.cookie = `${name}=; max-age=0; path=/${domain}`;
    }
    page = undefined;
  }
  for (const listener of listeners) listener();
}

// Google's script reads the `arguments` object itself, not an array.
function gtag(..._args: unknown[]) {
  const target = window as unknown as AnalyticsWindow;
  // eslint-disable-next-line prefer-rest-params
  (target.dataLayer ??= []).push(arguments);
}

/** Loads Google's script, which counts the first page itself; returns false when already loaded. */
function start(): boolean {
  (window as unknown as AnalyticsWindow)[`ga-disable-${MEASUREMENT_ID}`] = false;
  if (started) return false;
  started = true;
  // Must come first: anything Google sends before this holds the raw address.
  gtag("set", { ...page, allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, { ...page });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.append(script);
  return true;
}

/**
 * The address to report: the page and its campaign tags. Everything else in it is dropped, because
 * the shop search holds text the visitor typed.
 */
export function reportedAddress(href: string): string {
  const url = new URL(href);
  const kept = new URLSearchParams(
    [...url.searchParams].filter(([key]) => /^(utm_[a-z_]+|gclid)$/.test(key)),
  ).toString();
  return url.origin + url.pathname + (kept && `?${kept}`);
}

/** Never pass anything a visitor typed: names, phone numbers and messages stay out of Google. */
function track(event: string, details: Record<string, string | number> = {}) {
  if (!page || !isMeasured() || readConsent() !== "granted") return;
  gtag("event", event, { ...page, ...details });
}

function describePage(title: string) {
  return {
    page_location: reportedAddress(window.location.href),
    page_title: title,
    page_referrer: page?.page_location ?? (document.referrer && reportedAddress(document.referrer)),
  };
}

export function trackPage(title: string) {
  const next = describePage(title);
  if (next.page_location === page?.page_location) return;
  if (!isMeasured() || readConsent() !== "granted") return;
  page = next;
  if (start()) return;
  gtag("set", page);
  track("page_view");
}

export const trackLead = (lead: Lead, totalIls?: number) =>
  track("generate_lead", {
    lead_type: lead,
    ...(totalIls === undefined ? {} : { value: totalIls, currency: "ILS" }),
  });

export const trackAddToBag = (slug: string, priceIls: number, quantity: number) =>
  track("add_to_cart", { piece: slug, value: priceIls * quantity, currency: "ILS" });

/** A tap on one of the site's own WhatsApp links. The link's text is never sent. */
export const trackWhatsAppLink = () => track("whatsapp_click");
