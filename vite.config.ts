import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// The site is fully static: every page is rendered to HTML at build time, and Cloudflare
// serves the files (wrangler.jsonc). BASE_PATH is only set for the old github.io copy.
const base = process.env["BASE_PATH"] ?? "/";

export default defineConfig({
  base,
  server: { port: 8080 },
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // A link with search params shares its page's file, so only the plain address is rendered.
        filter: (page) => !page.path.includes("?"),
      },
      // Unknown addresses fall back to this page and render in the browser. Its path must differ from
      // "/", or it takes the home page's place and no index.html is written; "#" never reaches a page.
      spa: {
        enabled: true,
        maskPath: "/#not-found",
        prerender: { outputPath: "/404.html", crawlLinks: false },
      },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
