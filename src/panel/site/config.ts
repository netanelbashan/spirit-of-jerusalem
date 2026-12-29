/*
 * הקובץ הראשון שממלאים: מי העסק, ואיך הפאנל נראה. כל השאר בפאנל כללי.
 */
export const PANEL = {
  /** שם העסק. מופיע בפאנל ובכניסה, ואפשר לשנות אותו אחר כך מהפאנל */
  name: "Spirit of Jerusalem",
  /** שם קצר באנגלית לחיבור של קלוד: אותיות קטנות ומקפים */
  shortName: "spirit-of-jerusalem",
  /** משפט אחד באנגלית על העסק. קלוד קורא אותו לפני שהוא כותב באתר */
  about:
    "a studio in Israel that pours resin by hand: keepsakes of weddings and families, jewelry with Jerusalem stone, and Judaica. The site is in Hebrew and English, and every text exists in both",

  /** הצבע הראשי של המותג. כל הפאנל נצבע לפיו. בהיר מדי? הפאנל מכהה אותו לבד, רק אצלו */
  accent: "#1a2d42",
  /** רקע מסך הפתיחה של הפאנל. ריק = גוון בהיר של צבע המותג */
  paper: "#a7ced6",
  /** תמונה רחבה מהאתר למסך הפתיחה, עם צד ימין ריק לטקסט. ריק = רקע חלק */
  hero: "",
  /** קובץ הלוגו מתוך public. ריק = האות הראשונה של השם */
  logo: "/images/logo-small.webp",

  /** לאן כפתור בעמוד חדש מוביל: הטופס, עמוד יצירת קשר או וואטסאפ */
  contact: "/contact",
  /** מי שבנה את האתר. מופיע ב"שכחתי סיסמה": אליו פונים בשביל סיסמה חדשה. whatsapp: ספרות בלבד, 9725... */
  help: { name: "", whatsapp: "" },

  /** כתובות שכבר תפוסות על ידי עמודים קבועים באתר. ההתקנה ממלאת אותן לבד */
  taken: [
    "about",
    "admin",
    "cart",
    "checkout",
    "contact",
    "custom-preservation",
    "family-keepsakes",
    "faq",
    "shipping-returns",
    "shop",
    "workshops",
  ] as string[],
};
