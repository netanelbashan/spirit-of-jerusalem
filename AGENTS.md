## Project rules

- Next.js (App Router) on Cloudflare Workers through `@opennextjs/cloudflare`, with an admin panel at `/admin` and a D1 database (`wrangler.jsonc`). Every push to `main` goes live at https://spiritofjerusalem.com. The `gh-pages` branch only holds redirects from the old github.io address.
- The panel's own code is generic and gets replaced by updates: `src/panel/` except `src/panel/site/`, and `src/app/(panel)/`. Change only `src/panel/site/` and the site's own files.
- The site reads panel content only through `@/panel/lib/site`, by way of `src/lib/panel-data.ts` (server) and `src/lib/site-data.tsx` (client). A new server action in the panel starts with `requireAdmin()`, changes content through `mutate()`, and checks `advancedFor(u.id)` when it changes structure.
- Public copy defaults live in `src/i18n/en.ts` and `src/i18n/he.ts` (same shape); the panel stores only what was changed. Show a text with `<T k="home.lead" />` (`src/components/site/T.tsx`) and list it in `src/panel/site/fields.ts` in both languages, or it can't be edited. `src/test/panel-texts.test.ts` checks this.
- Products, the "more pieces" list and the questions are panel lists. `src/data/products.ts` and `src/data/pieces.ts` are only their starting content; editing them doesn't change a site that already has a database.
- Prices are whole shekels; other currencies are display-only via `formatPrice` in `src/lib/site.ts`.
- Orders and forms open WhatsApp with `composeMessage` and `openWhatsApp` (`src/lib/site.ts`). Call `openWhatsApp` straight from the submit handler, or browsers block the new window. Customer details are not saved in the panel, on purpose: don't add `sendInquiry` before there is a privacy policy.
- Layout uses logical classes (`ms-`, `ps-`, `start-`) so Hebrew RTL works. The saved language is applied after hydration; the server renders English.
- Public pages build their head with `pageHead` (`src/lib/seo.tsx`). The sitemap comes from the pages in `src/panel/site/fields.ts` and from the panel. A product with no `public/images/share-<slug>.jpg` shares its own photo.
- Google Analytics lives in `src/lib/analytics.ts`: public site only, after the visitor agrees. Its automatic "enhanced measurement" is off in Google, because it would send WhatsApp links that hold customer details. Never send it anything a visitor typed.
- Site images are static files in `public/images`, referenced through `src/lib/images.ts`; uploads from the panel are served from `/media`.
- The design system is `src/panel/site/design.ts` (its hex colours equal the oklch ones in `src/styles.css`) and `design-page.ts`.
- The font is Leon (Hafontia), licensed for this site. The repo is public, so its files stay out of git: they are in `fonts-private/` on this computer and in the database, served by `src/app/fonts/[name]/route.ts`. Load them with `node scripts/fonts.mjs fonts-private` (`--live` for the real site); a new local database needs this too.
- `.dev.vars` and `panel-users.local.md` hold secrets. Never commit or print them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
