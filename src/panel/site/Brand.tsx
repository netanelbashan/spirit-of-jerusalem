/*
 * הלוגו של העסק, לעמוד מערכת העיצוב. ברירת המחדל: האות הראשונה של השם. מחליפים ב-SVG של הלוגו.
 * - לאלמנט הראשי של Sign יש תמיד class בשם mark. העמוד קובע לו את הרוחב.
 * - id הוא השדה sign של הוריאציה (design-page.ts), למותג שהסמל שלו מתחלף. סמל אחד? מתעלמים ממנו.
 * - צבע שנעלם על רקע כהה: משתנה CSS, וב-brand.css מחליפים אותו תחת .is-dark, .is-ink, .is-accent.
 */
import { PANEL } from "@/panel/site/config";
import "./brand.css";

export function Sign({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={`mark ${className}`} data-sign={id}>
      <rect width="100" height="100" rx="26" className="mark__bg" />
      <text x="50" y="54" className="mark__t">
        {PANEL.name.trim().charAt(0)}
      </text>
    </svg>
  );
}

/** הסמל עם השם, בשורה */
export function Lockup({ id }: { id?: string }) {
  return (
    <span className="ds-lock">
      <Sign id={id} />
      <b>{PANEL.name}</b>
    </span>
  );
}

/** קווי הבנייה של הסמל, על רשת של 100: [x1, y1, x2, y2], ומידות לידם. note = הכלל של הסמל במשפט */
export const GRID: { lines: number[][]; marks: { x: number; y: number; t: string }[]; note: string } = {
  lines: [
    [0, -4, 0, 104],
    [100, -4, 100, 104],
    [50, -4, 50, 104],
    [-4, 0, 104, 0],
    [-4, 50, 104, 50],
    [-4, 100, 104, 100],
  ],
  marks: [],
  note: "",
};
