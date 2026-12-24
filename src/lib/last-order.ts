/** The order most recently written out in WhatsApp. */
export interface LastOrder {
  orderNumber: string;
  totalIls: number;
  /** Opens WhatsApp with the order again. It holds the visitor's details, so it lasts one tab. */
  href: string;
}

const STORAGE_KEY = "soj-last-order";

export function saveLastOrder(order: LastOrder) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // storage unavailable
  }
}

export function readLastOrder(): LastOrder | null {
  try {
    const raw = JSON.parse(
      sessionStorage.getItem(STORAGE_KEY) ?? "null",
    ) as Partial<LastOrder> | null;
    return typeof raw?.orderNumber === "string" &&
      typeof raw.totalIls === "number" &&
      raw.href?.startsWith("https://wa.me/")
      ? (raw as LastOrder)
      : null;
  } catch {
    return null;
  }
}
