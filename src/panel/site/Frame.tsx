/*
 * מה שעוטף עמוד שנבנה בפאנל.
 * התפריט והתחתית כבר ב-layout של האתר? משאירים ככה.
 * כל עמוד באתר מביא אותם בעצמו? שמים אותם כאן, מסביב ל-children.
 */
export default function Frame({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/** האתר כבר עוטף הכל ב-main (SiteShell), ולכן כאן div */
export function Main({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>{children}</div>
  );
}
