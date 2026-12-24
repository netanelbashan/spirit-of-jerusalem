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
    "name_en": "Jerusalem of Gold Pendant",
    "name_he": "ירושלים של זהב",
    "description_en": "A round pendant filled with golden grains of Jerusalem stone, held in clear resin. They look like sand, and every one of them is stone from Jerusalem.",
    "description_he": "תליון עגול מלא בגרגירים זהובים של אבן ירושלמית, שמורים באפוקסי שקוף. הם נראים כמו חול, וכולם אבנים מירושלים.",
    "materials_en": "Hand-poured clear resin, Jerusalem stone, fine chain.",
    "materials_he": "אפוקסי שקוף יצוק ביד, אבן ירושלמית, שרשרת עדינה.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "kind": "necklace",
    "price_ils": 190,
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
    "name_en": "Kinneret Pendant",
    "name_he": "כינרת",
    "description_en": "The water of the Kinneret meeting its shore: an oval pendant in deep teal resin beside golden grains of Jerusalem stone.",
    "description_he": "מי הכינרת פוגשים את החוף: תליון אובלי בטורקיז עמוק, לצד גרגירים זהובים של אבן ירושלמית.",
    "materials_en": "Hand-poured resin, Jerusalem stone, fine chain.",
    "materials_he": "אפוקסי יצוק ביד, אבן ירושלמית, שרשרת עדינה.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "kind": "necklace",
    "price_ils": 210,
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
    "name_en": "Judean Hills Pendant",
    "name_he": "הרי יהודה",
    "description_en": "Dried flowers growing above warm Jerusalem stones, like a hillside in the Judean Hills, inside a clear teardrop. Presented in a gift box.",
    "description_he": "פרחים מיובשים מעל אבנים ירושלמיות חמות, כמו מדרון בהרי יהודה, בתוך טיפה שקופה. מוגש בקופסת מתנה.",
    "materials_en": "Hand-poured clear resin, dried flowers, Jerusalem stones, gold-tone chain.",
    "materials_he": "אפוקסי שקוף יצוק ביד, פרחים מיובשים, אבנים ירושלמיות, שרשרת בגוון זהב.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "kind": "necklace",
    "price_ils": 240,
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
    "description_en": "A pair of round drop earrings in deep sea blue, with small shells from the Kinneret set in the resin. Each pair is poured by hand, so no two are quite alike.",
    "description_he": "זוג עגילים עגולים תלויים בכחול ים עמוק, עם צדפות קטנות מהכינרת בתוך האפוקסי. כל זוג נוצק ביד, ולכן אין שניים זהים.",
    "materials_en": "Hand-poured resin, shells from the Kinneret, pearl-tone bead, silver-tone ear hooks.",
    "materials_he": "אפוקסי יצוק ביד, צדפות מהכינרת, חרוז בגוון פנינה, ווי אוזן בגוון כסף.",
    "care_en": "Keep away from perfume, prolonged sunlight and heat. Wipe gently with a soft dry cloth.",
    "care_he": "יש להרחיק מבושם, משמש ממושכת ומחום. לנגב בעדינות במטלית רכה ויבשה.",
    "kind": "earrings",
    "price_ils": 170,
    "stock": 0,
    "images": [
      seaFoam.url
    ],
    "is_featured": true
  }
];
