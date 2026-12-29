/*
 * התוכן של עמוד מערכת העיצוב: השער ותשע השכבות. הצבעים והכללים עצמם ב-design.ts, והלוגו ב-Brand.tsx.
 * גם קלוד קורא מכאן את הגדלים, הפינות והקול לפני שהוא בונה עמוד.
 * איך ממלאים, ולאיזו רמה: references/design-system.md בסקיל. מה שריק לא מופיע.
 */
/** משנים ל-true רק אחרי שהכל כאן מולא לפי האתר, וצולם ונבדק */
export const FILLED: boolean = true;

/** צבע לכל תפקיד: שם מתוך COLORS, או #rrggbb */
export const ROLE = {
  paper: "#f5fafb",
  ink: "#1a2d42",
  accent: "copper",
  card: "#fbfefe",
  soft: "#eee1cc",
};
/** הגופנים כמו שהם כתובים ב-CSS של האתר, למשל var(--font-heading) */
export const FONT = {
  title: '"Bellefair", Georgia, serif',
  text: '"Assistant", system-ui, sans-serif',
  names: ["Bellefair", "Assistant"],
};
/** הקצה בין שכבות: מסכת CSS שחוזרת על עצמה (גל, שיניים, טפטוף). ריק = קו ישר */
export const EDGE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 40' preserveAspectRatio='none'%3E%3Cpath d='M0 20C50 4 90 34 150 22S250 2 300 16s70 14 100 4V40H0Z'/%3E%3C/svg%3E\")";

export const DS = {
  /** איך קוראים לשכבה בעולם של העסק: האפוקסי נוצק שכבה אחר שכבה */
  layer: "יציקה",
  layers: "9 יציקות.",
  gate: "Spirit of Jerusalem",
  note: "מחליפים יצירה, והכל מתחלף",
  stamp: "SPIRIT OF JERUSALEM · HANDMADE IN RESIN · ",
  bye: "עכשיו מייבשים.",
  seal: "מדבקה לקופסה",
  footer: "Spirit of Jerusalem",
};

/**
 * הוריאציות: 3-5 מוצרים או שירותים של העסק. כל אחת צובעת את כל העמוד בצבע שלה.
 * image = המוצר חתוך, בלי רקע. sign = איזה סמל, אם הלוגו מתחלף.
 */
export const THEMES: {
  id: string;
  name: string;
  product: string;
  line: string;
  ground: string;
  image: string;
  sign: string;
}[] = [
  {
    id: "gold",
    name: "ירושלים של זהב",
    product: "תליון עגול",
    line: "גרגירים זהובים של אבן ירושלמית, שמורים באפוקסי שקוף.",
    ground: "#eee1cc",
    image: "/images/golden-sand-pendant-chain.webp",
    sign: "",
  },
  {
    id: "kinneret",
    name: "כינרת",
    product: "תליון אובלי",
    line: "מי הכינרת פוגשים את החוף.",
    ground: "#a7ced6",
    image: "/images/sea-shore-pendant-chain.webp",
    sign: "",
  },
  {
    id: "hills",
    name: "הרי יהודה",
    product: "תליון טיפה",
    line: "פרחים מיובשים מעל אבנים ירושלמיות חמות.",
    ground: "#9eb19e",
    image: "/images/pressed-bloom-pendant-chain.webp",
    sign: "",
  },
  {
    id: "custom",
    name: "מזכרת אישית",
    product: "שימור אישי",
    line: "הזר, הכוס וההזמנה, בתוך יצירה אחת.",
    ground: "#dcb2b0",
    image: "/images/petal-block-cutout.webp",
    sign: "",
  },
];

/** כותרת לכל שכבה, הכלל שלה במשפט, וחפץ חתוך מהעולם של העסק שמרחף לידה */
export const HEADS: { id: string; title: string; rule: string; image?: string }[] = [
  { id: "sign", title: "הסמל", rule: "הטיפה של התליון, עם פרח בפנים. אותו קו על כל רקע." },
  {
    id: "colors",
    title: "הצבעים",
    rule: "מהים אל החול. לוחצים על צבע ומשנים, וכל האתר משתנה.",
    image: "/images/sea-foam-earrings-2.webp",
  },
  {
    id: "type",
    title: "הפונטים",
    rule: "Bellefair לכותרות, Assistant לכל השאר. שניהם בעברית ובאנגלית.",
  },
  { id: "icons", title: "האייקונים", rule: "קו אחד, בעובי אחד." },
  { id: "photos", title: "התמונות", rule: "היצירה לבד, בלי רקע. תכשיט תמיד תלוי." },
  {
    id: "parts",
    title: "הרכיבים",
    rule: "הכל פה עובד. נסו.",
    image: "/images/gold-leaf-pendant-cutout.webp",
  },
  { id: "rules", title: "החוקים", rule: "כל מה שצריך כדי לבנות עוד מסך. ובסוף, הכל בקוד אחד." },
  { id: "voice", title: "הקול", rule: "איך הסטודיו מדבר, ואיך הוא לא." },
  { id: "series", title: "הסדרה", rule: "אותם חוקים, כל פעם על יצירה אחרת." },
];

/** מילה או שתיים מהעסק, בענק. אפשר ללחוץ ולכתוב */
export const WORDS = { type: "לנצח", typeNote: "לוחצים וכותבים" };
export const SCALE: {
  name: string;
  use: string;
  sample: string;
  size: string;
  spec: string;
  title?: boolean;
  bold?: boolean;
}[] = [
  {
    name: "ענק",
    use: "המילה הגדולה של אזור",
    sample: "מזכרת",
    size: "clamp(3.25rem, 8.4vw, 8.5rem)",
    spec: "8.4vw / 52px",
    title: true,
  },
  {
    name: "כותרת",
    use: "אחת בכל אזור",
    sample: "ארבעה צעדים שקטים",
    size: "clamp(2.25rem, 3.4vw, 3rem)",
    spec: "48px / 36px",
    title: true,
  },
  {
    name: "משנה",
    use: "שם של יצירה או שלב",
    sample: "ספרו את הסיפור",
    size: "clamp(1.5rem, 2vw, 1.875rem)",
    spec: "30px / 24px",
    title: true,
  },
  {
    name: "טקסט",
    use: "כל השאר",
    sample: "כל פרט מיובש, מסודר ונוצק ביד, שכבה אחר שכבה.",
    size: "1.0625rem",
    spec: "17px",
  },
  { name: "פצפון", use: "הערות", sample: "התמונות להמחשה בלבד.", size: "0.875rem", spec: "14px" },
];

/** 6-12 אייקונים מהעולם של העסק, בקו אחד, 24x24 */
export const ICONS: { name: string; d: string }[] = [
  { name: "טיפה", d: "M12 3c2 4.500 6 7 6 11a6 6 0 0 1-12 0c0-4 4-6.500 6-11z" },
  {
    name: "תליון",
    d: "M4 3c1 5 4 7.500 8 7.500S19 8 20 3M12 10.500v2M12 12.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  },
  {
    name: "עגילים",
    d: "M7 8V5.500a1.500 1.500 0 1 1 1.500 1.500M7 8a3 4 0 1 0 0 8 3 4 0 0 0 0-8zM16 11V8.500A1.500 1.500 0 1 1 17.500 10M16 11a3 4 0 1 0 0 8 3 4 0 0 0 0-8z",
  },
  {
    name: "צדפה",
    d: "M12 20C6 18 3 14 3 10c2-4 5-5 9-5s7 1 9 5c0 4-3 8-9 10zM12 20V5M12 20 6.500 6.500M12 20l5.500-13.500",
  },
  {
    name: "פרח",
    d: "M12 11a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM12 11v10M12 17c-3 0-5-1.500-5.500-4M12 19c3 0 5-1.500 5.500-4",
  },
  { name: "אבן", d: "M4 15l3-7 6-3 6 4 1 7-5 4H8zM7 8l5 4 7-3M12 12l1 8" },
  { name: "כוס", d: "M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v6M8.500 20h7" },
  {
    name: "גל",
    d: "M2 9c3.500-3 6.500-3 10 0s6.500 3 10 0M2 15c3.500-3 6.500-3 10 0s6.500 3 10 0",
  },
];

export const PHOTOS: {
  parts: { src: string; w: number }[];
  partsNote: string;
  shots: { src: string; note: string; wide?: boolean }[];
  all: string[];
  allNote: string;
} = {
  /** פריט אחד מפורק לחלקים חתוכים, מלמעלה למטה. w = רוחב באחוזים */
  parts: [],
  partsNote: "",
  shots: [
    { src: "/images/studio-hands.jpg", note: "ידיים ליד השולחן. מראים איך זה נעשה.", wide: true },
    { src: "/images/shells-in-mould.jpg", note: "מקרוב, כשרואים את החומר." },
    { src: "/images/market-stall.jpg", note: "הדוכן כמו שהוא, באור יום." },
  ],
  all: [
    "/images/golden-sand-pendant-cutout.webp",
    "/images/sea-shore-pendant-cutout.webp",
    "/images/botanical-teardrop-cutout.webp",
    "/images/botanical-diamond-cutout.webp",
    "/images/stone-teardrop-cutout.webp",
    "/images/gold-leaf-pendant-cutout.webp",
    "/images/botanical-drop-cutout.webp",
    "/images/shell-sea-rounds-1.webp",
    "/images/shell-sea-rounds-2.webp",
    "/images/gold-flower-set-3.webp",
    "/images/petal-block-cutout.webp",
    "/images/rose-hearts-cutout.webp",
  ],
  allNote: "בלי רקע, מלפנים, ובאור רך.",
};

/** טופס שעובד, לפי מה שהלקוח של העסק באמת בוחר. price: 0 = בלי מחיר */
export const ORDER = {
  button: "להוסיף לסל",
  second: "לכל היצירות",
  sizesLabel: "איזו שרשרת?",
  sizes: [
    { name: "רגילה", add: "שרשרת רגילה", price: 0 },
    { name: "כסף", add: "שרשרת כסף", price: 0 },
    { name: "ציפוי זהב", add: "שרשרת בציפוי זהב", price: 0 },
  ],
  extrasLabel: "תוספות",
  extras: [] as string[],
  field: "שם מלא",
  sample: "נועם",
  error: "חסר רק השם.",
  thanks: "תודה!",
};

export const SHAPES = {
  corners: [
    { name: "כפתור", use: "כפתורים ובחירות", radius: "999px" },
    { name: "טופס", use: "משטחים של טפסים והסל", radius: "14px" },
    { name: "שדה", use: "שדות למילוי", radius: "12px" },
  ],
  cornersNote: "תמונות ואזורים נשארים בפינות ישרות.",
  spaces: [
    { name: "בין אייקון למילה", px: 10 },
    { name: "בין כפתורים", px: 12 },
    { name: "בין כרטיסים", px: 32 },
    { name: "שוליים בצדדים", px: 40 },
    { name: "בתוך טופס", px: 48 },
    { name: "מעל ומתחת לאזור", px: 80 },
  ],
  motion: [
    {
      name: "כניסה",
      use: "אזור עולה מעט, פעם אחת",
      spec: "0.5s · cubic-bezier(.22,.61,.36,1)",
      ease: "cubic-bezier(.22,.61,.36,1)",
      ms: 500,
    },
    {
      name: "תליון",
      use: "יורד על החוט ומתנדנד",
      spec: "1.1s · cubic-bezier(.2,.9,.25,1)",
      ease: "cubic-bezier(.2,.9,.25,1)",
      ms: 1100,
    },
    { name: "ריחוף", use: "כפתור הופך לנחושת", spec: "0.2s · ease", ease: "ease", ms: 200 },
  ],
  motionNote: "יש כפתור שעוצר את כל התנועה, ומי שביקש פחות תנועה במכשיר לא מקבל אותה בכלל.",
  phone: [
    "עמודה אחת, והכותרת ראשונה.",
    "התליונים תלויים לצד הכותרת, לא מעליה.",
    "כל מה שלוחצים: 44 פיקסלים לפחות.",
    "שדות בגודל 17, כדי שהאייפון לא יגדיל.",
    "כפתור הקנייה נשאר למטה כשגוללים.",
  ],
};

/** 3-4 משפטים כמו שהעסק מדבר, וליד כל אחד איך לא */
export const VOICE: { yes: string; no: string }[] = [
  { yes: "ספרו לנו מה תרצו לשמור, ואנחנו נמשיך משם.", no: "השאירו פרטים ונציג יחזור אליכם" },
  { yes: "נותרה אחת.", no: "מהרו! המלאי אוזל!" },
  { yes: "לא משלמים עכשיו.", no: "התשלום יבוצע בהתאם לתנאי ההזמנה" },
  { yes: "הסל שלכם ריק.", no: "אין פריטים להצגה" },
];

/** מאיפה לוקחים מחירים חיים: סוג תוכן ושדה מספר בו. הכותרת של הפריט היא השם של הוריאציה */
export const PRICES: { type: string; field: string } | null = { type: "shop", field: "price" };

/** 3 או 6 פוסטים. bg: שם של צבע, #rrggbb, או theme. product לוקח את הוריאציה, list את כולן */
export const SERIES: {
  kind: "product" | "photo" | "word" | "list" | "cut";
  bg?: string;
  image?: string;
  big?: string;
  small?: string;
}[] = [
  { kind: "product", bg: "theme" },
  { kind: "photo", image: "/images/moulds-flowers.jpg" },
  { kind: "word", bg: "navy", big: "לנצח" },
  {
    kind: "cut",
    bg: "sand",
    image: "/images/sea-shore-earrings-1.webp",
    big: "מהכינרת",
    small: "צדפות, מים וחוף",
  },
  { kind: "photo", image: "/images/shells-in-mould.jpg" },
  { kind: "list", bg: "aqua", big: "מה תלוי עכשיו?" },
];
export const HANDLE = { name: "spiritofjerusalem.com", line: "מזכרות ותכשיטים מאפוקסי, בעבודת יד" };
