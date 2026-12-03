export type Locale = "en" | "he";
export type Currency = "ILS" | "USD";

export const SITE_NAME = "Spirit of Jerusalem";
export const WHATSAPP_DISPLAY = "050-678-2192";
const WHATSAPP_INTL = "972506782192";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

/** Approximate display rate. Prices are stored and charged in shekels. */
export const ILS_PER_USD = 3.7;

export function formatPrice(ils: number, currency: Currency): string {
  if (currency === "USD") {
    return `$${Math.round(ils / ILS_PER_USD).toLocaleString("en-US")}`;
  }
  return `₪${ils.toLocaleString("en-US")}`;
}
