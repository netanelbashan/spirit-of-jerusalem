/** Where the site is served from: "" at a domain root, "/spirit-of-jerusalem" on GitHub Pages. */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Site photographs are static files in public/images. */
export const bouquet = { url: `${BASE}/images/bridal-bouquet.jpg` };
export const glass = { url: `${BASE}/images/chuppah-glass.jpg` };
export const goldenSand = { url: `${BASE}/images/golden-sand-pendant.jpg` };
export const hero = { url: `${BASE}/images/hero-botanical-resin.jpg` };
export const collection = { url: `${BASE}/images/jewelry-collection.jpg` };
/** The logo at display size; the full one is for link previews and search engines. */
export const logoSmall = { url: `${BASE}/images/logo-small.webp` };
export const logo = { url: `${BASE}/images/logo-round.jpg` };
export const pressedBloom = { url: `${BASE}/images/pressed-bloom-pendant.jpg` };
export const botanicals = { url: `${BASE}/images/pressed-botanicals.jpg` };
export const seaFoam = { url: `${BASE}/images/sea-foam-earrings.jpg` };
export const seaShore = { url: `${BASE}/images/sea-shore-pendant.jpg` };
export const hands = { url: `${BASE}/images/studio-hands.jpg` };
export const moulds = { url: `${BASE}/images/studio-moulds.jpg` };
export const shells = { url: `${BASE}/images/studio-shells.jpg` };

// Studio photographs of finished pieces.
export const botanicalTeardrop = { url: `${BASE}/images/botanical-teardrop.jpg` };
export const shellRounds = { url: `${BASE}/images/shell-sea-rounds.jpg` };
export const seaShoreEarrings = { url: `${BASE}/images/sea-shore-earrings.jpg` };
export const sandHeart = { url: `${BASE}/images/sand-heart-keyring.jpg` };
export const sandEarrings = { url: `${BASE}/images/golden-sand-earrings.jpg` };
export const goldLeaf = { url: `${BASE}/images/gold-leaf-pendant.jpg` };
export const pearlNecklace = { url: `${BASE}/images/pearl-necklace.jpg` };
export const pearlDrop = { url: `${BASE}/images/pearl-drop-pendant.jpg` };
export const pearlEarrings = { url: `${BASE}/images/pearl-chain-earrings.jpg` };
export const stoneTeardrop = { url: `${BASE}/images/stone-teardrop.jpg` };
export const botanicalDiamond = { url: `${BASE}/images/botanical-diamond.jpg` };
export const botanicalDrop = { url: `${BASE}/images/botanical-drop.jpg` };
export const plaqueWood = { url: `${BASE}/images/keepsake-plaque-wood.jpg` };
export const plaqueSatin = { url: `${BASE}/images/keepsake-plaque-satin.jpg` };
export const plaquePhoto = { url: `${BASE}/images/wedding-photo-plaque.jpg` };
export const bowl = { url: `${BASE}/images/botanical-bowl.jpg` };
export const necklaces = { url: `${BASE}/images/necklace-collection.jpg` };

// The stall, the workbench and newer pieces.
export const stall = { url: `${BASE}/images/market-stall.jpg` };
export const bookmarks = { url: `${BASE}/images/resin-bookmarks.jpg` };
export const petalBlock = { url: `${BASE}/images/petal-block.jpg` };
export const goldFlowers = { url: `${BASE}/images/gold-flower-set.jpg` };
export const roseHearts = { url: `${BASE}/images/rose-hearts.jpg` };
export const jewelryTree = { url: `${BASE}/images/jewelry-tree.jpg` };
export const mouldsFlowers = { url: `${BASE}/images/moulds-flowers.jpg` };
export const mouldsTeardrops = { url: `${BASE}/images/moulds-teardrops.jpg` };
export const shellsInMould = { url: `${BASE}/images/shells-in-mould.jpg` };
export const curingPieces = { url: `${BASE}/images/curing-pieces.jpg` };
export const workshopTable = { url: `${BASE}/images/workshop-table.jpg` };
export const workshopMaterials = { url: `${BASE}/images/workshop-materials.jpg` };

// Pendants cut out of their photographs, for the hanging display on the home page.
export const botanicalTeardropCutout = { url: `${BASE}/images/botanical-teardrop-cutout.webp`, width: 720, height: 913 };
export const botanicalDiamondCutout = { url: `${BASE}/images/botanical-diamond-cutout.webp`, width: 560, height: 732 };
export const goldLeafCutout = { url: `${BASE}/images/gold-leaf-pendant-cutout.webp`, width: 440, height: 640 };
export const seaShoreCutout = { url: `${BASE}/images/sea-shore-pendant-cutout.webp`, width: 600, height: 800 };
export const goldenSandCutout = { url: `${BASE}/images/golden-sand-pendant-cutout.webp`, width: 600, height: 627 };
export const stoneTeardropCutout = { url: `${BASE}/images/stone-teardrop-cutout.webp`, width: 520, height: 690 };

// Finished pieces without their photographed backgrounds; placement is in src/lib/pieces.ts.
export const cutouts = {
  seaShoreChain: { url: `${BASE}/images/sea-shore-pendant-chain.webp`, width: 519, height: 1135 },
  goldenSandChain: { url: `${BASE}/images/golden-sand-pendant-chain.webp`, width: 612, height: 1137 },
  pressedBloomChain: { url: `${BASE}/images/pressed-bloom-pendant-chain.webp`, width: 503, height: 781 },
  seaFoam1: { url: `${BASE}/images/sea-foam-earrings-1.webp`, width: 441, height: 887 },
  seaFoam2: { url: `${BASE}/images/sea-foam-earrings-2.webp`, width: 465, height: 892 },
  goldLeafChain: { url: `${BASE}/images/gold-leaf-pendant-chain.webp`, width: 407, height: 1031 },
  pearlDropChain: { url: `${BASE}/images/pearl-drop-pendant-chain.webp`, width: 429, height: 1125 },
  pearlNecklaceChain: { url: `${BASE}/images/pearl-necklace-chain.webp`, width: 708, height: 1190 },
  sandHeart: { url: `${BASE}/images/sand-heart-keyring-cutout.webp`, width: 485, height: 1189 },
  seaShoreEarring1: { url: `${BASE}/images/sea-shore-earrings-1.webp`, width: 320, height: 765 },
  seaShoreEarring2: { url: `${BASE}/images/sea-shore-earrings-2.webp`, width: 323, height: 755 },
  sandEarring1: { url: `${BASE}/images/golden-sand-earrings-1.webp`, width: 317, height: 707 },
  sandEarring2: { url: `${BASE}/images/golden-sand-earrings-2.webp`, width: 310, height: 713 },
  pearlEarring1: { url: `${BASE}/images/pearl-chain-earrings-1.webp`, width: 302, height: 908 },
  pearlEarring2: { url: `${BASE}/images/pearl-chain-earrings-2.webp`, width: 296, height: 900 },
  goldFlower1: { url: `${BASE}/images/gold-flower-set-1.webp`, width: 257, height: 619 },
  goldFlower2: { url: `${BASE}/images/gold-flower-set-2.webp`, width: 259, height: 642 },
  goldFlower3: { url: `${BASE}/images/gold-flower-set-3.webp`, width: 337, height: 433 },
  botanicalDrop: { url: `${BASE}/images/botanical-drop-cutout.webp`, width: 656, height: 822 },
  shellRound1: { url: `${BASE}/images/shell-sea-rounds-1.webp`, width: 351, height: 356 },
  shellRound2: { url: `${BASE}/images/shell-sea-rounds-2.webp`, width: 348, height: 346 },
  bookmarks: { url: `${BASE}/images/resin-bookmarks-cutout.webp`, width: 871, height: 1316 },
  petalBlock: { url: `${BASE}/images/petal-block-cutout.webp`, width: 387, height: 485 },
  roseHearts: { url: `${BASE}/images/rose-hearts-cutout.webp`, width: 974, height: 890 },
  plaqueWood: { url: `${BASE}/images/keepsake-plaque-wood-cutout.webp`, width: 1100, height: 745 },
  plaqueSatin: { url: `${BASE}/images/keepsake-plaque-satin-cutout.webp`, width: 877, height: 628 },
  plaquePhoto: { url: `${BASE}/images/wedding-photo-plaque-cutout.webp`, width: 1200, height: 1118 },
  bowl: { url: `${BASE}/images/botanical-bowl-cutout.webp`, width: 931, height: 831 },
  jewelryTree: { url: `${BASE}/images/jewelry-tree-cutout.webp`, width: 1000, height: 961 },
  necklaces: { url: `${BASE}/images/necklace-collection-cutout.webp`, width: 1800, height: 1091 },
};

/** The same teardrop pendant at close-up size, for the home page. */
export const teardropCloseup = { url: `${BASE}/images/teardrop-closeup.webp`, width: 1500, height: 1903 };

/** Phone-size versions of the two largest pictures. */
export const teardropCloseupSmall = { url: `${BASE}/images/teardrop-closeup-800.webp`, width: 800 };
export const necklacesSmall = { url: `${BASE}/images/necklace-collection-cutout-900.webp`, width: 900 };

export const siteImages = [logoSmall, teardropCloseupSmall, necklacesSmall, bouquet, glass, goldenSand, hero, collection, logo, pressedBloom, botanicals, seaFoam, seaShore, hands, moulds, shells, botanicalTeardrop, shellRounds, seaShoreEarrings, sandHeart, sandEarrings, goldLeaf, pearlNecklace, pearlDrop, pearlEarrings, stoneTeardrop, botanicalDiamond, botanicalDrop, plaqueWood, plaqueSatin, plaquePhoto, bowl, necklaces, stall, bookmarks, petalBlock, goldFlowers, roseHearts, jewelryTree, mouldsFlowers, mouldsTeardrops, shellsInMould, curingPieces, workshopTable, workshopMaterials, botanicalTeardropCutout, botanicalDiamondCutout, goldLeafCutout, seaShoreCutout, goldenSandCutout, stoneTeardropCutout, teardropCloseup, ...Object.values(cutouts)] as const;
