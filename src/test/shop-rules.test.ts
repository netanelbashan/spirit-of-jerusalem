import { describe, expect, it } from "vitest";
import { cartTotal } from "@/lib/catalog";
import { composeMessage, formatPrice, ILS_PER_USD } from "@/lib/site";

describe("prices", () => {
  it("shows shekel prices as stored", () => {
    expect(formatPrice(450, "ILS")).toBe("₪450");
    expect(formatPrice(1200, "ILS")).toBe("₪1,200");
  });

  it("converts to dollars with the display rate", () => {
    expect(formatPrice(370, "USD")).toBe(`$${Math.round(370 / ILS_PER_USD)}`);
  });
});

describe("bag total", () => {
  const products = [
    { id: "a", price_ils: 140, stock: 1 },
    { id: "b", price_ils: 180, stock: 3 },
  ];

  it("adds price times quantity", () => {
    expect(cartTotal([{ productId: "b", quantity: 2 }], products)).toBe(360);
  });

  it("adds the chosen chain or earring upgrade to each piece", () => {
    const pieces = [
      { id: "n", price_ils: 190, stock: 2, kind: "necklace" as const },
      { id: "e", price_ils: 170, stock: 1, kind: "earrings" as const },
    ];
    expect(cartTotal([{ productId: "n", quantity: 2, upgrade: "silver" }], pieces)).toBe(780);
    expect(cartTotal([{ productId: "e", quantity: 1, upgrade: "gold" }], pieces)).toBe(240);
    expect(cartTotal([{ productId: "n", quantity: 1 }], pieces)).toBe(190);
  });

  it("never counts more than the stock", () => {
    expect(cartTotal([{ productId: "a", quantity: 5 }], products)).toBe(140);
  });

  it("ignores pieces that are no longer listed", () => {
    expect(cartTotal([{ productId: "gone", quantity: 1 }], products)).toBe(0);
  });
});

describe("WhatsApp messages", () => {
  it("puts each filled answer on its own line under the title", () => {
    expect(
      composeMessage("Contact", [
        ["Full name *", "Dana"],
        ["How many people?", "12"],
        ["Subject", "  "],
      ]),
    ).toBe("Contact\n\nFull name: Dana\nHow many people: 12");
  });
});
