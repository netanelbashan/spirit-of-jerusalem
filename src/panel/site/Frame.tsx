/*
 * מה שעוטף עמוד שנבנה בפאנל.
 * התפריט והתחתית כבר ב-layout של האתר? משאירים ככה.
 * כל עמוד באתר מביא אותם בעצמו? שמים אותם כאן, מסביב ל-children.
 */
export default function Frame({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

/**
 * האתר כבר עוטף הכל ב-main (SiteShell), ולכן כאן div.
 * עמוד שנבנה בפאנל כתוב בשפה אחת, והאתר בשתיים: dir="auto" מיישר אותו לפי השפה שבה הוא כתוב.
 */
export function Main({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={className} dir="auto">
      {children}
    </div>
  );
}
