import * as images from "./images";

interface Part {
  image: { url: string; width: number; height: number };
  /** Horizontal centre and width, in % of the stage. */
  x: number;
  w: number;
  /** Vertical centre in % of the stage (floating pieces only). */
  y?: number;
  /** Where it hangs from, as a fraction of the image. Chains start a little above it, hidden behind the rod. */
  hole?: [number, number];
  /** Cord length from the rod to the hole, in % of the stage. Pieces with their own chain or hook have none. */
  cord?: number;
}

export interface Piece {
  move: "swing" | "float" | "stand";
  /** Stage width / height. */
  ratio: number;
  parts: Part[];
}

const cut = images.cutouts;
const hanging = (...parts: Part[]): Piece => ({ move: "swing", ratio: 4 / 5, parts });
const floating = (ratio: number, ...parts: Part[]): Piece => ({ move: "float", ratio, parts });

/** Every finished piece without its photographed background, as it is hung or floated on the page. */
export const PIECES = {
  seaShore: hanging({ image: cut.seaShoreChain, x: 50, w: 50, hole: [0.37, 0.05] }),
  goldenSand: hanging({ image: cut.goldenSandChain, x: 50, w: 57, hole: [0.41, 0.05] }),
  pressedBloom: hanging({ image: cut.pressedBloomChain, x: 50, w: 66, hole: [0.43, 0.08] }),
  seaFoam: hanging(
    { image: cut.seaFoam1, x: 24, w: 39, hole: [0.45, 0] },
    { image: cut.seaFoam2, x: 75, w: 40, hole: [0.2, 0] },
  ),
  goldLeaf: hanging({ image: cut.goldLeafChain, x: 50, w: 43, hole: [0.45, 0.05] }),
  pearlDrop: hanging({ image: cut.pearlDropChain, x: 50, w: 40, hole: [0.5, 0.05] }),
  pearlNecklace: hanging({ image: cut.pearlNecklaceChain, x: 50, w: 60, hole: [0.5, 0.06] }),
  sandHeart: hanging({ image: cut.sandHeart, x: 50, w: 43, hole: [0.42, 0] }),
  seaShoreEarrings: hanging(
    { image: cut.seaShoreEarring1, x: 28, w: 35, hole: [0.39, 0] },
    { image: cut.seaShoreEarring2, x: 73, w: 35, hole: [0.2, 0] },
  ),
  sandEarrings: hanging(
    { image: cut.sandEarring1, x: 28, w: 36, hole: [0.76, 0] },
    { image: cut.sandEarring2, x: 73, w: 36, hole: [0.46, 0] },
  ),
  pearlEarrings: hanging(
    { image: cut.pearlEarring1, x: 28, w: 33, hole: [0.64, 0] },
    { image: cut.pearlEarring2, x: 74, w: 33, hole: [0.26, 0] },
  ),
  goldFlowers: hanging(
    { image: cut.goldFlower1, x: 20, w: 31, hole: [0.36, 0] },
    { image: cut.goldFlower3, x: 50, w: 34, hole: [0.55, 0.05], cord: 50 },
    { image: cut.goldFlower2, x: 81, w: 31, hole: [0.33, 0] },
  ),
  botanicalDrop: hanging({
    image: cut.botanicalDrop,
    x: 50,
    w: 62,
    hole: [0.486, 0.096],
    cord: 27,
  }),
  botanicalTeardrop: hanging({
    image: images.botanicalTeardropCutout,
    x: 50,
    w: 62,
    hole: [0.505, 0.06],
    cord: 25,
  }),
  botanicalDiamond: hanging({
    image: images.botanicalDiamondCutout,
    x: 50,
    w: 60,
    hole: [0.453, 0.072],
    cord: 25,
  }),
  stoneTeardrop: hanging({
    image: images.stoneTeardropCutout,
    x: 50,
    w: 58,
    hole: [0.535, 0.139],
    cord: 30,
  }),
  shellRounds: floating(
    4 / 5,
    { image: cut.shellRound1, x: 30, y: 33, w: 52 },
    { image: cut.shellRound2, x: 69, y: 68, w: 52 },
  ),
  bookmarks: floating(4 / 5, { image: cut.bookmarks, x: 50, w: 72 }),
  petalBlock: floating(4 / 5, { image: cut.petalBlock, x: 50, w: 68 }),
  roseHearts: floating(4 / 5, { image: cut.roseHearts, x: 50, w: 90 }),
  plaqueWood: floating(4 / 3, { image: cut.plaqueWood, x: 50, w: 88 }),
  plaqueSatin: floating(4 / 3, { image: cut.plaqueSatin, x: 50, w: 84 }),
  plaquePhoto: floating(5 / 4, { image: cut.plaquePhoto, x: 50, w: 72 }),
  bowl: floating(4 / 3, { image: cut.bowl, x: 50, w: 68 }),
  jewelryTree: {
    move: "stand",
    ratio: 4 / 3,
    parts: [{ image: cut.jewelryTree, x: 50, w: 72 }],
  },
} satisfies Record<string, Piece>;

export type PieceName = keyof typeof PIECES;

/** A piece is found by its photograph (the picture of the same name) and by its own cutout. */
const BY_PHOTO = new Map<string, PieceName>(
  (Object.keys(PIECES) as PieceName[]).flatMap((name) => [
    [images[name].url, name] as const,
    [PIECES[name].parts[0]!.image.url, name] as const,
  ]),
);

/** Photos uploaded in the admin panel have no cutout and return undefined. */
export const pieceForPhoto = (url: string | undefined) => (url ? BY_PHOTO.get(url) : undefined);
