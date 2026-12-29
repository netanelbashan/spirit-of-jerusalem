import { trackLead, type Lead } from "./analytics";

export type Locale = "en" | "he";
export type Currency = "ILS" | "USD";

export const SITE_NAME = "Spirit of Jerusalem";
/** The public address, for links that need a full URL. */
export const SITE_URL: string =
  process.env["NEXT_PUBLIC_SITE_URL"] ?? "https://spiritofjerusalem.com";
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

/**
 * Opens WhatsApp with the message. Call it straight from the submit handler, or it is blocked.
 * Analytics counts the kind of request and an order's total, never the message.
 */
export function openWhatsApp(message: string, lead: Lead, totalIls?: number): string {
  const href = whatsappLink(message);
  window.open(href, "_blank", "noopener");
  trackLead(lead, totalIls);
  return href;
}

/**
 * Trims every text answer and checks the form again, because the browser accepts a required field
 * that holds only spaces. Shows the browser's own message and returns false when one is missing.
 */
export function checkAnswers(form: HTMLFormElement): boolean {
  for (const field of form.elements) {
    if (
      field instanceof HTMLTextAreaElement ||
      (field instanceof HTMLInputElement && /^(text|tel|email)$/.test(field.type))
    )
      field.value = field.value.trim();
  }
  return form.reportValidity();
}

/** At least seven digits, however they are spaced; for a phone field's `pattern`. */
export const PHONE_PATTERN = "(\\D*\\d){7,}\\D*";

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
