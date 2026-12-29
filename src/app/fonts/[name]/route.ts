import { getCloudflareContext } from "@opennextjs/cloudflare";

type Statement = {
  bind(...values: string[]): Statement;
  first<Row>(): Promise<Row | null>;
};
type SiteEnv = { DB: { prepare(sql: string): Statement } };

/*
 * The site's paid font. Its files are in the database, not in git, because the repo is public.
 * It is not panel content and has no versions, so it is read here and not through @/panel/lib/site.
 * scripts/fonts.mjs puts the files there. A changed font needs a new file name: browsers keep it for a year.
 */
export async function GET(_req: Request, { params }: RouteContext<"/fonts/[name]">) {
  const { name } = await params;
  if (!/^[a-z0-9-]+\.woff2$/.test(name)) return new Response("Not found", { status: 404 });
  const { env } = await getCloudflareContext({ async: true });
  const font = await (env as unknown as SiteEnv).DB.prepare(
    "SELECT body FROM panel_files WHERE key = ?1",
  )
    .bind(`fonts/${name}`)
    .first<{ body: string }>();
  if (!font) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(Buffer.from(font.body, "base64")), {
    headers: {
      "content-type": "font/woff2",
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
    },
  });
}
