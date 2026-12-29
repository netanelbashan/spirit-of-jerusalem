import { en } from "@/i18n/en";
import { he } from "@/i18n/he";
import * as images from "@/lib/images";
import type { Piece } from "@/lib/site-data";

/** Pieces the studio has made that are not listed in the shop, in the order they are shown. */
const ORDER = [
  "bookmarks",
  "petalBlock",
  "goldFlowers",
  "roseHearts",
  "botanicalTeardrop",
  "goldLeaf",
  "seaShoreEarrings",
  "botanicalDiamond",
  "pearlNecklace",
  "stoneTeardrop",
  "sandEarrings",
  "botanicalDrop",
  "shellRounds",
  "pearlEarrings",
  "sandHeart",
  "pearlDrop",
] as const satisfies readonly (keyof typeof en.shop.look)[];

export const PIECES_SHOWN: Piece[] = ORDER.map((key) => ({
  title: { he: he.shop.look[key], en: en.shop.look[key] },
  image: images[key].url,
}));
