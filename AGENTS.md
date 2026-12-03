<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Shop runs on Lovable Cloud tables (`products`, `orders`, `order_items`), not Shopify: the owner chose a built-in shop.
- Orders are created only through the `place_order` database function called from `placeOrder` (server): it re-reads prices and locks stock, so the browser never sets totals.
- Prices are stored in ILS integers; other currencies are display-only via `formatPrice` in `src/lib/site.ts`.
- All public copy lives in `src/i18n/en.ts` and `src/i18n/he.ts` (same shape); layout uses logical classes (`ms-`, `ps-`, `start-`) so Hebrew RTL works. The saved language is applied after hydration; the server renders English.
- Forms store submissions from server functions with the admin client; tables have no anonymous policies.
- Product photos uploaded in the admin go to the private `product-images` bucket and are served by `/api/media/$`: the workspace blocks public buckets.
- Admin access is the `admin` row in `user_roles` (first account created gets it); UI checks are cosmetic, RLS enforces.
- Existing site images are static files in `public/images`, referenced through `src/lib/images.ts`; resolve historical product asset URLs on public/admin reads so existing and older deployments keep working. Retain unused CDN pointers only for historical deployments; new admin uploads still use private storage because the deployed filesystem is not writable.
