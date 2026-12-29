import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { en } from "@/i18n/en";
import { he } from "@/i18n/he";
import { flatten, withContent } from "@/i18n/texts";
import { cartTotal, unitPrice } from "@/lib/catalog";
import { DEFAULTS, FIELDS } from "@/panel/site/fields";

const source = ["src/views", "src/components/site"]
  .flatMap((dir) => readdirSync(dir).map((file) => readFileSync(`${dir}/${file}`, "utf8")))
  .join("\n");

describe("texts that can be changed in the admin panel", () => {
  it("lists every text the pages mark as editable, in both languages", () => {
    const marked = [...source.matchAll(/<T\s+k=(?:"([^"]+)"|\{`([^`]+)`\})/g)].map(
      ([, plain, template]) => plain ?? template ?? "",
    );
    expect(marked.length).toBeGreaterThan(150);
    const missing = marked.filter((key) => {
      const pattern = new RegExp(`^${key.replace(/\./g, "\\.").replace(/\$\{[^}]+\}/g, "[^.]+")}$`);
      const matches = flatten(en).filter(([path]) => pattern.test(path));
      return (
        matches.length === 0 ||
        matches.some(([path]) => !FIELDS[`en.${path}`] || !FIELDS[`he.${path}`])
      );
    });
    expect(missing).toEqual([]);
  });

  it("starts every field with the wording of the dictionaries, within its length", () => {
    for (const [dict, locale] of [
      [en, "en"],
      [he, "he"],
    ] as const) {
      for (const [path, text] of flatten(dict, locale)) {
        if (!(path in FIELDS)) continue;
        expect(DEFAULTS[path]).toBe(text);
        expect(text.length).toBeLessThanOrEqual(FIELDS[path]!.max);
      }
    }
  });

  it("puts a changed text in its own language only", () => {
    const changed = { "he.home.process.0.title": "חדש" };
    expect(withContent(he, "he", changed).home.process[0]!.title).toBe("חדש");
    expect(withContent(en, "en", changed)).toEqual(en);
  });
});

describe("upgrade prices from the admin panel", () => {
  const piece = { id: "a", price_ils: 190, kind: "necklace", upgrade_ils: 250, stock: 1 } as const;
  it("uses the panel's price for the piece and the bag", () => {
    expect(unitPrice(piece, "gold")).toBe(440);
    expect(unitPrice(piece)).toBe(190);
    expect(cartTotal([{ productId: "a", quantity: 1, upgrade: "gold" }], [piece])).toBe(440);
  });
});
