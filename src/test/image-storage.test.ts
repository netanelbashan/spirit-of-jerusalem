import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { resolveSiteImage, siteImages } from "@/lib/images";

describe("local image storage", () => {
  it("keeps every site image in the local public folder", () => {
    for (const image of siteImages) {
      expect(image.url.startsWith("/images/")).toBe(true);
      expect(existsSync(`public${image.url}`)).toBe(true);
    }
  });

  it("serves existing product photo addresses from local files", () => {
    expect(resolveSiteImage("/__l5e/assets-v1/9b1f07b1-4394-4ac3-9041-b1acd300e6a7/golden-sand-pendant.jpg"))
      .toBe("/images/golden-sand-pendant.jpg");
  });

  it("preserves newly uploaded photos and already-local addresses", () => {
    expect(resolveSiteImage("/api/media/new-piece.jpg")).toBe("/api/media/new-piece.jpg");
    expect(resolveSiteImage("/images/sea-foam-earrings.jpg")).toBe("/images/sea-foam-earrings.jpg");
  });
});