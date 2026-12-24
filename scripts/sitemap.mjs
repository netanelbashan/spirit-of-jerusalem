// Runs after the build: lists every built page that has a canonical link and allows indexing.
import { globSync, readFileSync, writeFileSync } from "node:fs";

const root = "dist/client";
const urls = globSync("**/*.html", { cwd: root })
  .filter((file) => file !== "404.html")
  .map((file) => readFileSync(`${root}/${file}`, "utf8"))
  .filter((html) => !/<meta name="robots" content="noindex/.test(html))
  .flatMap((html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? [])
  .sort();
if (urls.length === 0) throw new Error("No canonical links found, so the sitemap would be empty.");

const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
writeFileSync(
  `${root}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
);
console.log(`Sitemap: ${urls.length} pages`);
