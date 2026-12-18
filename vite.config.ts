import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// The site is fully static: every page is rendered to HTML at build time, and GitHub Pages
// serves the files. BASE_PATH is "/spirit-of-jerusalem/" on GitHub Pages and "/" on a domain.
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
      // Unknown addresses and links with search params fall back to this page and render in the browser.
      spa: { enabled: true, prerender: { outputPath: "/404.html", crawlLinks: false } },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
