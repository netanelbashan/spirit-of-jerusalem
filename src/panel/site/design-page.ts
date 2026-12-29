/*
 * התוכן של עמוד מערכת העיצוב: השער ותשע השכבות. הצבעים והכללים עצמם ב-design.ts, והלוגו ב-Brand.tsx.
 * גם קלוד קורא מכאן את הגדלים, הפינות והקול לפני שהוא בונה עמוד.
 * איך ממלאים, ולאיזו רמה: references/design-system.md בסקיל. מה שריק לא מופיע.
 */
import { PANEL } from "@/panel/site/config";

/** משנים ל-true רק אחרי שהכל כאן מולא לפי האתר, וצולם ונבדק */
export const FILLED: boolean = false;

/** צבע לכל תפקיד: שם מתוך COLORS, או #rrggbb */
export const ROLE = { paper: "#f7f5f1", ink: "#1f1a1b", accent: "accent", card: "#ffffff", soft: "#ebe6df" };
/** הגופנים כמו שהם כתובים ב-CSS של האתר, למשל var(--font-heading) */
export const FONT = { title: "inherit", text: "inherit", names: ["גופן הכותרות", "גופן הטקסט"] };
/** הקצה בין שכבות: מסכת CSS שחוזרת על עצמה (גל, שיניים, טפטוף). ריק = קו ישר */
export const EDGE = "";

export const DS = {
  /** איך קוראים לשכבה בעולם של העסק: קומה, פרק, תחנה */
  layer: "שכבה",
  layers: "9 שכבות.",
  gate: PANEL.name,
  note: "מחליפים, והכל מתחלף",
  /** טקסט מסביב לחותמת, 35-50 תווים, עם נקודה מפרידה בסוף. ריק = בלי חותמת */
  stamp: "",
  bye: "זהו.",
  seal: "מדבקה",
  footer: "",
};

/**
 * הוריאציות: 3-5 מוצרים או שירותים של העסק. כל אחת צובעת את כל העמוד בצבע שלה.
 * image = המוצר חתוך, בלי רקע. sign = איזה סמל, אם הלוגו מתחלף.
 */
export const THEMES: { id: string; name: string; product: string; line: string; ground: string; image: string; sign: string }[] = [
  { id: "main", name: PANEL.name, product: PANEL.name, line: "משפט אחד על המוצר או השירות.", ground: "#e9e2d8", image: "", sign: "" },
];

/** כותרת לכל שכבה, הכלל שלה במשפט, וחפץ חתוך מהעולם של העסק שמרחף לידה */
export const HEADS: { id: string; title: string; rule: string; image?: string }[] = [
  { id: "sign", title: "הסמל", rule: "איך הוא בנוי, ואיך הוא נראה על כל רקע." },
  { id: "colors", title: "הצבעים", rule: "לוחצים על צבע ומשנים, וכל האתר משתנה." },
  { id: "type", title: "הפונטים", rule: "אחד לכותרות, ואחד לכל השאר." },
  { id: "icons", title: "האייקונים", rule: "קו אחד, בעובי אחד." },
  { id: "photos", title: "התמונות", rule: "אותו אור, אותה זווית, אותה משפחה." },
  { id: "parts", title: "הרכיבים", rule: "הכל פה עובד. נסו." },
  { id: "rules", title: "החוקים", rule: "כל מה שצריך כדי לבנות עוד מסך. ובסוף, הכל בקוד אחד." },
  { id: "voice", title: "הקול", rule: "איך העסק מדבר, ואיך הוא לא." },
  { id: "series", title: "הסדרה", rule: "אותם חוקים, כל פעם על משהו אחר." },
];

/** מילה או שתיים מהעסק, בענק. אפשר ללחוץ ולכתוב */
export const WORDS = { type: "שלום!", typeNote: "לוחצים וכותבים" };
export const SCALE: { name: string; use: string; sample: string; size: string; spec: string; title?: boolean; bold?: boolean }[] = [
  { name: "ענק", use: "מילה אחת בעמוד", sample: "100", size: "clamp(64px, 10vw, 200px)", spec: "10vw / 64px", title: true, bold: true },
  { name: "כותרת", use: "אחת בכל אזור", sample: "כותרת של אזור", size: "clamp(34px, 4vw, 72px)", spec: "4vw / 34px", title: true, bold: true },
  { name: "משנה", use: "שם של פריט", sample: "שם של פריט", size: "clamp(19px, 1.5vw, 28px)", spec: "1.5vw / 19px", title: true, bold: true },
  { name: "טקסט", use: "כל השאר", sample: "כך נראית פסקה רגילה באתר.", size: "clamp(16px, 1.15vw, 20px)", spec: "1.15vw / 16px" },
  { name: "פצפון", use: "הערות ותאריכים", sample: "הערה קטנה", size: "clamp(13px, 0.85vw, 17px)", spec: "0.85vw / 13px" },
];

/** 6-12 אייקונים מהעולם של העסק, בקו אחד, 24x24 */
export const ICONS: { name: string; d: string }[] = [
  { name: "קופסה", d: "M4 9h16v11H4zM4 9l2-4h12l2 4M12 5v15M9 9V5M15 9V5" },
  { name: "משלוח", d: "M3 6h11v10H3zM14 9h4l3 4v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
  { name: "תאריך", d: "M4 6h16v14H4zM4 10h16M8 3.500V7M16 3.500V7M12 17c-2.500-1.500-2.500-3.500-1.300-3.700.7 0 1.300.7 1.300.7s.6-.7 1.300-.7c1.200.2 1.200 2.200-1.300 3.700z" },
  { name: "טלפון", d: "M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" },
  { name: "עריכה", d: "M4 20h16M5 16l10.500-10.500 3 3L8 19H5zM13.500 7.500l3 3" },
  { name: "הודעה", d: "M4 5h16v11h-9l-5 4v-4H4zM12 13c-3-1.800-3-4.200-1.500-4.500.8 0 1.500.9 1.500.9s.7-.9 1.500-.9c1.500.3 1.500 2.700-1.500 4.500z" },
];

export const PHOTOS: { parts: { src: string; w: number }[]; partsNote: string; shots: { src: string; note: string; wide?: boolean }[]; all: string[]; allNote: string } = {
  /** פריט אחד מפורק לחלקים חתוכים, מלמעלה למטה. w = רוחב באחוזים */
  parts: [],
  partsNote: "",
  /** 2-4 צילומים מהאתר, וכלל קצר על כל אחד */
  shots: [],
  /** 10-20 מוצרים חתוכים, באותה זווית */
  all: [],
  allNote: "",
};

/** טופס שעובד, לפי מה שהלקוח של העסק באמת בוחר. price: 0 = בלי מחיר */
export const ORDER = {
  button: "ליצירת קשר",
  second: "לכל השירותים",
  sizesLabel: "מה מחפשים?",
  sizes: [
    { name: "ייעוץ", add: "ייעוץ", price: 0 },
    { name: "פרויקט", add: "פרויקט", price: 0 },
  ],
  extrasLabel: "תוספות",
  extras: [] as string[],
  field: "השם שלכם",
  sample: "נועם",
  error: "חסר רק השם.",
  thanks: "תודה!",
};

export const SHAPES = {
  corners: [
    { name: "כרטיס", use: "כרטיסים ותמונות", radius: "16px" },
    { name: "כפתור", use: "כפתורים ושדות", radius: "10px" },
    { name: "גלולה", use: "בחירות", radius: "999px" },
  ],
  cornersNote: "",
  spaces: [
    { name: "בין אייקון למילה", px: 10 },
    { name: "בין כפתורים", px: 16 },
    { name: "בין כרטיסים", px: 24 },
    { name: "בתוך כרטיס", px: 32 },
    { name: "שוליים בצדדים", px: 72 },
    { name: "בין אזורים", px: 120 },
  ],
  motion: [
    { name: "כניסה", use: "אזור נכנס פעם אחת בגלילה", spec: "0.8s · cubic-bezier(.22,1,.36,1)", ease: "cubic-bezier(.22,1,.36,1)", ms: 800 },
    { name: "לחיצה", use: "כפתור יורד מעט", spec: "0.12s", ease: "ease-out", ms: 120 },
  ],
  motionNote: "מי שביקש פחות תנועה, מקבל אפס תנועה.",
  phone: ["עמודה אחת, והדבר החשוב ראשון.", "הכפתור הראשי ברוחב מלא.", "כל מה שלוחצים: 44 פיקסלים לפחות.", "שדה בגודל 16 ומעלה, אחרת האייפון מגדיל.", "אין ריחוף: מה שמתגלה בריחוף, גלוי תמיד."],
};

/** 3-4 משפטים כמו שהעסק מדבר, וליד כל אחד איך לא */
export const VOICE: { yes: string; no: string }[] = [
  { yes: "במה אפשר לעזור?", no: "אנא בחרו קטגוריית פנייה" },
  { yes: "חסר רק מספר טלפון.", no: "שגיאה: שדה חובה" },
];

/** מאיפה לוקחים מחירים חיים: סוג תוכן ושדה מספר בו. הכותרת של הפריט היא השם של הוריאציה */
export const PRICES: { type: string; field: string } | null = null;

/** 3 או 6 פוסטים. bg: שם של צבע, #rrggbb, או theme. product לוקח את הוריאציה, list את כולן */
export const SERIES: { kind: "product" | "photo" | "word" | "list" | "cut"; bg?: string; image?: string; big?: string; small?: string }[] = [
  { kind: "product", bg: "theme" },
  { kind: "word", bg: "accent", big: "שלום!" },
  { kind: "list", bg: "#1f1a1b", big: "מה אצלנו?" },
];
export const HANDLE = { name: "business.name", line: "מה העסק עושה, ואיפה" };
