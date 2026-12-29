import { notFound } from "next/navigation";

/* כל כתובת שלא קיימת באתר מגיעה לכאן, ומקבלת את עמוד ה-404 של האתר */
export default function Missing() {
  notFound();
}
