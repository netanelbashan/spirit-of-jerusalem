/*
 * הסמל של האתר לעמוד מערכת העיצוב: טיפת האפוקסי עם הפרח, מתוך החותמת (src/components/site/Drop.tsx).
 * לאלמנט הראשי של Sign יש תמיד class בשם mark. העמוד קובע לו את הרוחב. הצבעים לפי הרקע: brand.css.
 */
import { DROP_PATH } from "@/components/site/Drop";
import { PANEL } from "@/panel/site/config";
import "./brand.css";

export function Sign({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={`mark ${className}`} data-sign={id}>
      <g transform="translate(12.5 0.5) scale(0.75)">
        <path d={DROP_PATH} className="mark__drop" />
        <path
          d="M50 116C47 96 52 80 47 62M49 92c-10-3-16-11-17-21M50 82c11-3 17-11 19-22"
          className="mark__stem"
        />
        <g className="mark__bloom">
          <circle cx="47" cy="58" r="7" />
          <circle cx="31" cy="68" r="6" />
          <circle cx="70" cy="57" r="6" />
        </g>
      </g>
    </svg>
  );
}

/** הסמל עם השם, בשורה */
export function Lockup({ id }: { id?: string }) {
  return (
    <span className="ds-lock" dir="ltr">
      <Sign id={id} />
      <b>{PANEL.name}</b>
    </span>
  );
}

/** קווי הבנייה של הסמל, על רשת של 100: [x1, y1, x2, y2], ומידות לידם. note = הכלל של הסמל במשפט */
export const GRID: {
  lines: number[][];
  marks: { x: number; y: number; t: string }[];
  note: string;
} = {
  lines: [
    [15.5, -4, 15.5, 104],
    [50, -4, 50, 104],
    [84.5, -4, 84.5, 104],
    [-4, 2, 104, 2],
    [-4, 66.5, 104, 66.5],
    [-4, 98.7, 104, 98.7],
  ],
  marks: [],
  note: "טיפה אחת, ובתוכה פרח אחד. הקו תמיד באותו עובי, והשם אף פעם לא בתוך הטיפה.",
};
