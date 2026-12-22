# Spirit of Jerusalem

The website of the Spirit of Jerusalem studio: handcrafted resin keepsakes, jewelry and Judaica.

It is a static site. Every page is rendered to HTML when the site is built, and
Cloudflare serves the files. There is no server and no database: orders and
forms open WhatsApp with a ready message that the visitor sends to the studio.

## Change the site

- **Products, prices and stock:** `src/data/products.ts`
- **Text, in English and Hebrew:** `src/i18n/en.ts` and `src/i18n/he.ts`
- **Photos:** files in `public/images`, listed in `src/lib/images.ts`
- **WhatsApp number:** `src/lib/site.ts`

## Work locally

You need Node.js 22 or later.

```sh
npm install
npm run dev      # http://localhost:8080
npm test
npm run build    # writes the site to dist/client
```

## Publishing

Every push to `main` publishes the site to https://spiritofjerusalem.com:
Cloudflare runs `npm run build`, then `npx wrangler deploy`, with the settings
in `wrangler.jsonc`.

`npm run deploy` updates only the older copy on GitHub Pages, at
https://netanelbashan.github.io/spirit-of-jerusalem/.
