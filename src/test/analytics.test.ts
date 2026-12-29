import { beforeEach, describe, expect, it, vi } from "vitest";
import { composeMessage } from "@/lib/site";

type Layer = Window & { dataLayer?: ArrayLike<unknown>[] };
const sent = () =>
  JSON.stringify(((window as Layer).dataLayer ?? []).map((item) => [...Array.from(item)]));

async function load(siteUrl: string) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", siteUrl);
  return { ...(await import("@/lib/analytics")), ...(await import("@/lib/site")) };
}

describe("analytics", () => {
  beforeEach(() => {
    // Node has no localStorage of its own.
    vi.stubGlobal("localStorage", sessionStorage);
    sessionStorage.clear();
    delete (window as Layer).dataLayer;
    document.head.innerHTML = "";
    vi.spyOn(window, "open").mockReturnValue(null);
  });

  it("stays silent until the visitor agrees, and again after a refusal", async () => {
    const site = await load(window.location.origin);
    site.trackPage("Home");
    site.openWhatsApp("hi", "contact");
    expect((window as Layer).dataLayer).toBeUndefined();
    expect(document.querySelector("script")).toBeNull();

    site.setConsent("granted");
    site.trackPage("Home");
    expect(document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(1);
    // Google counts the first page itself, so a second one here would double it.
    expect(sent()).not.toContain("page_view");
    const count = (window as Layer).dataLayer!.length;
    document.cookie = "_ga=1; path=/";
    site.setConsent("denied");
    site.openWhatsApp("hi", "contact");
    expect((window as Layer).dataLayer).toHaveLength(count);
    expect(document.cookie).not.toContain("_ga");
  });

  it("does not measure previews or local copies", async () => {
    const site = await load("https://spiritofjerusalem.com");
    site.setConsent("granted");
    site.trackPage("Home");
    expect((window as Layer).dataLayer).toBeUndefined();
  });

  it("counts an order without the customer's details", async () => {
    const site = await load(window.location.origin);
    site.setConsent("granted");
    site.trackPage("Checkout");
    site.openWhatsApp(
      composeMessage("Order", [
        ["Name", "Dana"],
        ["Phone", "0501234567"],
      ]),
      "order",
      150,
    );
    expect(sent()).toContain('"lead_type":"order","value":150');
    expect(sent()).not.toMatch(/Dana|0501234567|wa\.me/);
  });

  it("gives Google the cleaned address from the very first event", async () => {
    const site = await load(window.location.origin);
    window.history.replaceState(null, "", "/shop?q=dana&utm_source=ig");
    site.setConsent("granted");
    site.trackPage("Shop");
    expect(sent()).toMatch(/^\[\["set",\{"page_location":"[^"]*\/shop\?utm_source=ig"/);
    expect(sent()).not.toContain("dana");
    window.history.replaceState(null, "", "/");
    site.trackPage("Home");
    site.trackPage("Home");
    expect(sent().match(/page_view/g)).toHaveLength(1);
  });

  it("keeps campaign tags and drops what a visitor typed", async () => {
    const { reportedAddress } = await load(window.location.origin);
    expect(reportedAddress("https://a.com/shop?q=dana&utm_source=ig#x")).toBe(
      "https://a.com/shop?utm_source=ig",
    );
    expect(reportedAddress("https://a.com/shop?q=dana")).toBe("https://a.com/shop");
  });
});
