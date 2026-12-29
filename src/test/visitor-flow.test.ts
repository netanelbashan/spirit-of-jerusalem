import { existsSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { pageTitle } from "@/components/site/PageTitle";
import { PRODUCTS } from "@/data/products";
import { en } from "@/i18n/en";
import { he } from "@/i18n/he";
import { readLastOrder, saveLastOrder } from "@/lib/last-order";
import { checkAnswers, PHONE_PATTERN } from "@/lib/site";

describe("forms", () => {
  const form = (name: string, phone: string) => {
    document.body.innerHTML = `<form><input name="name" required /><input name="phone" type="tel" pattern="${PHONE_PATTERN}" /></form>`;
    const element = document.querySelector("form")!;
    (element.elements.namedItem("name") as HTMLInputElement).value = name;
    (element.elements.namedItem("phone") as HTMLInputElement).value = phone;
    return element;
  };

  it("refuses a required answer that is only spaces", () => {
    expect(checkAnswers(form("   ", ""))).toBe(false);
    expect(checkAnswers(form(" Dana ", ""))).toBe(true);
  });

  it("accepts real phone numbers only", () => {
    for (const phone of ["050-678-2192", "+972 (50) 678 2192", "0506782192"])
      expect(checkAnswers(form("Dana", phone))).toBe(true);
    for (const phone of ["abcde", "12345"]) expect(checkAnswers(form("Dana", phone))).toBe(false);
  });
});

describe("last order", () => {
  beforeEach(() => sessionStorage.clear());

  it("survives a reload, and ignores anything that is not a WhatsApp link", () => {
    const order = { orderNumber: "SOJ-1", totalIls: 150, href: "https://wa.me/972?text=hi" };
    expect(readLastOrder()).toBeNull();
    saveLastOrder(order);
    expect(readLastOrder()).toEqual(order);
    saveLastOrder({ ...order, href: "https://example.com" });
    expect(readLastOrder()).toBeNull();
  });
});

describe("page details", () => {
  it("titles pages in the visitor's language", () => {
    expect(pageTitle("/shop", he, "he", PRODUCTS)).toBe(he.shop.metaTitle);
    expect(pageTitle("/shop/", en, "en", PRODUCTS)).toBe(en.shop.metaTitle);
    expect(pageTitle("/shop/golden-sand-round-pendant", he, "he", PRODUCTS)).toContain("ירושלים של זהב");
    expect(pageTitle("/nope", he, "he", PRODUCTS)).toContain(he.common.notFoundTitle);
  });

  it("has a share picture for every product", () => {
    for (const { slug } of PRODUCTS)
      expect(existsSync(`public/images/share-${slug}.jpg`)).toBe(true);
  });
});
