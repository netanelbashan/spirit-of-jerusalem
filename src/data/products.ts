import type { Product } from "@/lib/catalog";
import { goldenSand, pressedBloom, seaFoam, seaShore } from "@/lib/images";

/**
 * The shop catalogue. The site is static, so products live here: change a price, the stock or a
 * description in this file and publish again. Prices are whole shekels.
 */
export const PRODUCTS: Product[] = [
  {
    "id": "1d8b0e10-ecdd-4093-a717-d16ce609bef8",
    "slug": "golden-sand-round-pendant",
    "category": "jewelry",
    "name_en": "Golden Sand Round Pendant",
    "name_he": "תליון חול זהוב עגול",
    "description_en": "Grains of sand and tiny stones gathered and held in clear resin, a small circle of the land to wear close to the heart.",
    "description_he": "גרגירי חול ואבנים זעירות שנאספו ונשמרו בשרף שקוף, עיגול קטן של הארץ לענוד קרוב ללב.",
    "materials_en": "Hand-poured clear resin, natural sand and stone, fine chain.",
    "materials_he": "שרף שקוף יצוק ביד, חול ואבן טבעיים, שרשרת עדינה.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "price_ils": 150,
    "stock": 1,
    "images": [
      goldenSand.url
    ],
    "is_featured": true
  },
  {
    "id": "ca19e071-b995-47b7-8b9c-32b45f6725cf",
    "slug": "sea-and-shore-oval-pendant",
    "category": "jewelry",
    "name_en": "Sea & Shore Oval Pendant",
    "name_he": "תליון ים וחוף אובלי",
    "description_en": "Where the water meets the sand: an oval pendant of deep teal resin flowing into a shoreline of natural grains.",
    "description_he": "במקום שבו המים פוגשים את החול: תליון אובלי בשרף טורקיז עמוק הנשפך אל קו חוף של גרגירים טבעיים.",
    "materials_en": "Hand-poured resin, natural sand and stone, fine chain.",
    "materials_he": "שרף יצוק ביד, חול ואבן טבעיים, שרשרת עדינה.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "price_ils": 160,
    "stock": 1,
    "images": [
      seaShore.url
    ],
    "is_featured": true
  },
  {
    "id": "c6b87331-9c7c-46b2-acb5-ac3aafc17c43",
    "slug": "pressed-bloom-teardrop-pendant",
    "category": "jewelry",
    "name_en": "Pressed Bloom Teardrop Pendant",
    "name_he": "תליון טיפה עם פרחים מיובשים",
    "description_en": "A clear teardrop holding a tiny dried bouquet above a bed of warm stones, presented in a gift box.",
    "description_he": "טיפה שקופה האוצרת זר מיובש זעיר מעל מצע של אבנים חמות, מוגשת בקופסת מתנה.",
    "materials_en": "Hand-poured clear resin, dried flowers, natural stones, gold-tone chain.",
    "materials_he": "שרף שקוף יצוק ביד, פרחים מיובשים, אבנים טבעיות, שרשרת בגוון זהב.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "price_ils": 180,
    "stock": 1,
    "images": [
      pressedBloom.url
    ],
    "is_featured": true
  },
  {
    "id": "7eb9f5db-b86f-4dba-bb3a-3fd5ac89f816",
    "slug": "sea-foam-round-earrings",
    "category": "jewelry",
    "name_en": "Sea Foam Round Earrings",
    "name_he": "עגילי קצף ים עגולים",
    "description_en": "A pair of round drop earrings in deep sea blue, with pale fragments drifting through the resin like foam on a wave. Each pair is poured by hand, so no two are quite alike.",
    "description_he": "זוג עגילים עגולים תלויים בכחול ים עמוק, עם שברים בהירים הנסחפים בתוך השרף כמו קצף על גל. כל זוג נוצק ביד, ולכן אין שניים זהים.",
    "materials_en": "Hand-poured resin, natural inclusions, pearl-tone bead, silver-tone ear hooks.",
    "materials_he": "שרף יצוק ביד, שילובים טבעיים, חרוז בגוון פנינה, ווי אוזן בגוון כסף.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "price_ils": 140,
    "stock": 0,
    "images": [
      seaFoam.url
    ],
    "is_featured": true
  }
];
