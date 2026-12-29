import type { MetadataRoute } from "next";
import { fixedUrls, panelUrls } from "@/panel/lib/sitemap";

export const dynamic = "force-dynamic";

/* העמודים הקבועים של האתר (PAGES ב-panel/site/fields.ts), ואחריהם כל מה שנפתח בפאנל */
/* הסל וסיום ההזמנה הם של הלקוח עצמו, ולא לגוגל */
const PRIVATE = /\/(cart|checkout)$/;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [...new Set([...fixedUrls(), ...(await panelUrls())])]
    .filter((url) => !PRIVATE.test(url))
    .map((url) => ({ url }));
}
