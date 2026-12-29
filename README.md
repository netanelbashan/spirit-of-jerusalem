# Spirit of Jerusalem

The website of the Spirit of Jerusalem studio: handcrafted resin keepsakes, jewelry and Judaica.

It is a Next.js site on Cloudflare Workers with an admin panel at `/admin`.
Orders and forms open WhatsApp with a ready message that the visitor sends to
the studio; no customer details are stored.

## Change the site

Sign in at `/admin` to change texts (Hebrew and English), pictures, products,
prices, stock, questions and colours. Every change is kept as a version that can
be restored. The WhatsApp number is in `src/lib/site.ts`.

## Work locally

You need Node.js 22 or later.

```sh
npm install
npm run panel:db     # sets up the local database
node scripts/panel-user.mjs <email> "<name>" --local
npm run dev          # http://localhost:3000, panel at /admin
npm test
node scripts/panel-check.mjs
```

The password is written to `panel-users.local.md`, which stays out of git. The
panel also needs a `.dev.vars` file with `SESSION_SECRET`.

## Publishing

Every push to `main` publishes the site to https://spiritofjerusalem.com:
Cloudflare runs `npx opennextjs-cloudflare build`, then
`npx opennextjs-cloudflare deploy`, with the settings in `wrangler.jsonc`.

The old address, https://netanelbashan.github.io/spirit-of-jerusalem/, redirects
there from the `gh-pages` branch.
