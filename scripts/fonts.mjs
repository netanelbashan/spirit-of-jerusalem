/* Puts the paid font files into the site's database: node scripts/fonts.mjs <folder> [--live] */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const folder = process.argv[2];
const where = process.argv.includes("--live") ? "--remote" : "--local";
const files = readdirSync(folder).filter((f) => /^[a-z0-9-]+\.woff2$/.test(f));
if (!files.length) throw new Error("No .woff2 files with a simple lowercase name in " + folder);
const dir = mkdtempSync(join(tmpdir(), "fonts-"));
const sql = join(dir, "fonts.sql");
writeFileSync(
  sql,
  files
    .map(
      (f) =>
        `INSERT OR REPLACE INTO panel_files (key, type, body) VALUES ('fonts/${f}', 'font/woff2', '${readFileSync(join(folder, f)).toString("base64")}');`,
    )
    .join("\n"),
);
try {
  execFileSync(
    process.execPath,
    ["node_modules/wrangler/bin/wrangler.js", "d1", "execute", "spirit-of-jerusalem-db", where, "--yes", "--file", sql],
    { stdio: ["ignore", "ignore", "inherit"] },
  );
  console.log(`✓ ${files.join(", ")} (${where.slice(2)})`);
} finally {
  rmSync(dir, { recursive: true });
}
