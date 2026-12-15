/** Existing site photographs are static files deployed with the application. */
export const bouquet = { url: "/images/bridal-bouquet.jpg" };
export const glass = { url: "/images/chuppah-glass.jpg" };
export const goldenSand = { url: "/images/golden-sand-pendant.jpg" };
export const hero = { url: "/images/hero-botanical-resin.jpg" };
export const collection = { url: "/images/jewelry-collection.jpg" };
export const logo = { url: "/images/logo-round.jpg" };
export const pressedBloom = { url: "/images/pressed-bloom-pendant.jpg" };
export const botanicals = { url: "/images/pressed-botanicals.jpg" };
export const seaFoam = { url: "/images/sea-foam-earrings.jpg" };
export const seaShore = { url: "/images/sea-shore-pendant.jpg" };
export const hands = { url: "/images/studio-hands.jpg" };
export const moulds = { url: "/images/studio-moulds.jpg" };
export const shells = { url: "/images/studio-shells.jpg" };

// Studio photographs of finished pieces.
export const botanicalTeardrop = { url: "/images/botanical-teardrop.jpg" };
export const shellRounds = { url: "/images/shell-sea-rounds.jpg" };
export const seaShoreEarrings = { url: "/images/sea-shore-earrings.jpg" };
export const sandHeart = { url: "/images/sand-heart-keyring.jpg" };
export const sandEarrings = { url: "/images/golden-sand-earrings.jpg" };
export const goldLeaf = { url: "/images/gold-leaf-pendant.jpg" };
export const pearlNecklace = { url: "/images/pearl-necklace.jpg" };
export const pearlDrop = { url: "/images/pearl-drop-pendant.jpg" };
export const pearlEarrings = { url: "/images/pearl-chain-earrings.jpg" };
export const stoneTeardrop = { url: "/images/stone-teardrop.jpg" };
export const botanicalDiamond = { url: "/images/botanical-diamond.jpg" };
export const botanicalDrop = { url: "/images/botanical-drop.jpg" };
export const plaqueWood = { url: "/images/keepsake-plaque-wood.jpg" };
export const plaqueSatin = { url: "/images/keepsake-plaque-satin.jpg" };
export const plaquePhoto = { url: "/images/wedding-photo-plaque.jpg" };
export const bowl = { url: "/images/botanical-bowl.jpg" };
export const necklaces = { url: "/images/necklace-collection.jpg" };

// The stall, the workbench and newer pieces.
export const stall = { url: "/images/market-stall.jpg" };
export const bookmarks = { url: "/images/resin-bookmarks.jpg" };
export const petalBlock = { url: "/images/petal-block.jpg" };
export const goldFlowers = { url: "/images/gold-flower-set.jpg" };
export const roseHearts = { url: "/images/rose-hearts.jpg" };
export const jewelryTree = { url: "/images/jewelry-tree.jpg" };
export const mouldsFlowers = { url: "/images/moulds-flowers.jpg" };
export const mouldsTeardrops = { url: "/images/moulds-teardrops.jpg" };
export const shellsInMould = { url: "/images/shells-in-mould.jpg" };
export const curingPieces = { url: "/images/curing-pieces.jpg" };

// Pendants cut out of their photographs, for the hanging display on the home page.
export const botanicalTeardropCutout = { url: "/images/botanical-teardrop-cutout.webp", width: 720, height: 913 };
export const botanicalDiamondCutout = { url: "/images/botanical-diamond-cutout.webp", width: 560, height: 732 };
export const goldLeafCutout = { url: "/images/gold-leaf-pendant-cutout.webp", width: 440, height: 640 };
export const seaShoreCutout = { url: "/images/sea-shore-pendant-cutout.webp", width: 600, height: 800 };
export const goldenSandCutout = { url: "/images/golden-sand-pendant-cutout.webp", width: 600, height: 627 };
export const stoneTeardropCutout = { url: "/images/stone-teardrop-cutout.webp", width: 520, height: 690 };

export const siteImages = [bouquet, glass, goldenSand, hero, collection, logo, pressedBloom, botanicals, seaFoam, seaShore, hands, moulds, shells, botanicalTeardrop, shellRounds, seaShoreEarrings, sandHeart, sandEarrings, goldLeaf, pearlNecklace, pearlDrop, pearlEarrings, stoneTeardrop, botanicalDiamond, botanicalDrop, plaqueWood, plaqueSatin, plaquePhoto, bowl, necklaces, stall, bookmarks, petalBlock, goldFlowers, roseHearts, jewelryTree, mouldsFlowers, mouldsTeardrops, shellsInMould, curingPieces, botanicalTeardropCutout, botanicalDiamondCutout, goldLeafCutout, seaShoreCutout, goldenSandCutout, stoneTeardropCutout] as const;

// Resolve historical product URLs without changing shared data or older deployments.
const legacyImages = new Map<string, string>([
  ["/__l5e/assets-v1/2b9e477f-936f-4968-ba68-836818c8204d/bridal-bouquet.jpg", bouquet.url],
  ["/__l5e/assets-v1/1db2c268-6454-4ce2-93d3-ff843b22511c/chuppah-glass.jpg", glass.url],
  ["/__l5e/assets-v1/9b1f07b1-4394-4ac3-9041-b1acd300e6a7/golden-sand-pendant.jpg", goldenSand.url],
  ["/__l5e/assets-v1/357c2f09-f3b7-4b09-aa91-95081229cea2/hero-botanical-resin.jpg", hero.url],
  ["/__l5e/assets-v1/e000e254-3aef-4cb7-b07d-4f9fb279878d/jewelry-collection.jpg", collection.url],
  ["/__l5e/assets-v1/31933284-fb86-46d6-81cf-73b68287025e/logo-round.jpg", logo.url],
  ["/__l5e/assets-v1/2c6b66a0-5442-4c2e-8673-fec1817a06b1/pressed-bloom-pendant.jpg", pressedBloom.url],
  ["/__l5e/assets-v1/11a3495b-5f7f-4fdc-b61a-737f8b139176/pressed-botanicals.jpg", botanicals.url],
  ["/__l5e/assets-v1/c19b48db-3644-475f-a032-cc43c91d1814/sea-foam-earrings.jpg", seaFoam.url],
  ["/__l5e/assets-v1/8c203d50-9c8f-4dd8-8a28-0a2f2b1e27c8/sea-shore-pendant.jpg", seaShore.url],
  ["/__l5e/assets-v1/8d9067e5-3d78-4b74-90f6-a7623cce8cf6/studio-hands.jpg", hands.url],
  ["/__l5e/assets-v1/545e591d-0335-45fb-b469-7840470fd4ee/studio-moulds.jpg", moulds.url],
  ["/__l5e/assets-v1/c4495e47-e5f2-4a63-a1b0-fc0bed6031b5/studio-shells.jpg", shells.url],
]);

export function resolveSiteImage(url: string): string {
  return legacyImages.get(url) ?? url;
}
