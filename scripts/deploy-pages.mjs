// Builds the site and publishes it to the gh-pages branch, which GitHub Pages serves.
// Run with: npm run deploy
// With a custom domain later, run: SITE_URL=https://your-domain BASE_PATH=/ npm run deploy
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.env.BASE_PATH ?? "/spirit-of-jerusalem/";
const siteUrl = process.env.SITE_URL ?? "https://netanelbashan.github.io/spirit-of-jerusalem";
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: "inherit", ...opts });

run("npm", ["test"], { shell: true });
run("npm", ["run", "build"], {
  shell: true,
  env: { ...process.env, BASE_PATH: base, VITE_SITE_URL: siteUrl.replace(/\/$/, "") },
});

const remote = execFileSync("git", ["remote", "get-url", "origin"]).toString().trim();
const source = execFileSync("git", ["rev-parse", "--short", "HEAD"]).toString().trim();
const dir = mkdtempSync(join(tmpdir(), "soj-pages-"));
try {
  cpSync("dist/client", dir, { recursive: true });
  // Stops GitHub Pages from running Jekyll, which would hide files starting with "_".
  writeFileSync(join(dir, ".nojekyll"), "");
  const git = (...args) => run("git", args, { cwd: dir });
  git("init", "-q", "-b", "gh-pages");
  git("add", "-A");
  git("commit", "-q", "-m", `Publish site from ${source}`);
  git("push", "-f", remote, "gh-pages");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`Published to ${siteUrl}/`);
