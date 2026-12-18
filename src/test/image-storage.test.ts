import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { siteImages } from "@/lib/images";

describe("local image storage", () => {
  it("keeps every site image in the local public folder", () => {
    for (const image of siteImages) {
      expect(image.url.startsWith("/images/")).toBe(true);
      expect(existsSync(`public${image.url}`)).toBe(true);
    }
  });

  it("shows every product with a local photo", () => {
    for (const product of PRODUCTS) {
      expect(product.images.length).toBeGreaterThan(0);
      for (const url of product.images) expect(existsSync(`public${url}`)).toBe(true);
    }
  });
});
