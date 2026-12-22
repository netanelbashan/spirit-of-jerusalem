export type Locale = "en" | "he";
export type Currency = "ILS" | "USD";

export const SITE_NAME = "Spirit of Jerusalem";
/** The public address. scripts/deploy-pages.mjs overrides it for the github.io copy. */
export const SITE_URL: string = import.meta.env["VITE_SITE_URL"] ?? "https://spiritofjerusalem.com";
export const WHATSAPP_DISPLAY = "050-678-2192";
const WHATSAPP_INTL = "972506782192";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

/**
 * A title, then one "label: answer" line per filled answer. The site has no server, so forms
 * and orders reach the studio as a WhatsApp message the visitor sends.
 */
export function composeMessage(title: string, rows: Array<[label: string, value: string]>): string {
  const lines = rows
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label.replace(/[\s*?:]+$/, "")}: ${value.trim()}`);
  return [title, "", ...lines].join("\n");
}

/** Opens WhatsApp with the message. Call it straight from the submit handler, or it is blocked. */
export function openWhatsApp(message: string): string {
  const href = whatsappLink(message);
  window.open(href, "_blank", "noopener");
  return href;
}

/** Reads a trimmed text answer from a submitted form. */
export function formValue(form: FormData, key: string): string {
  const entry = form.get(key);
  return typeof entry === "string" ? entry.trim() : "";
}

/** Approximate display rate. Prices are stored and charged in shekels. */
export const ILS_PER_USD = 3.7;

export function formatPrice(ils: number, currency: Currency): string {
  if (currency === "USD") {
    return `$${Math.round(ils / ILS_PER_USD).toLocaleString("en-US")}`;
  }
  return `₪${ils.toLocaleString("en-US")}`;
}
