import PanelProvider from "@/panel/PanelProvider";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../../styles.css";
import { SiteShell } from "@/components/site/SiteShell";
import { getSiteData } from "@/lib/panel-data";
import { siteContent } from "@/panel/lib/site";
import { DEFAULTS } from "@/panel/site/fields";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Spirit of Jerusalem | Art of the Soul",
  description:
    "Handcrafted resin artistry preserving wedding memories and the nature of Israel as keepsakes, jewelry and Judaica.",
  icons: { icon: { url: "/favicon.png", type: "image/png" } },
};

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [data, content] = await Promise.all([getSiteData(), siteContent()]);
  const changed = Object.fromEntries(
    Object.entries(content).filter(([key, value]) => value !== DEFAULTS[key]),
  );
  return (
    <html lang="en" className="js" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/leon-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Without scripts, scroll reveals never run: show everything. */}
        <noscript>
          <style>
            {
              ".reveal,.reveal-img,.reveal-img img{opacity:1!important;transform:none!important;clip-path:none!important}"
            }
          </style>
        </noscript>
      </head>
      <body>
        <PanelProvider>
          <SiteShell data={data} changed={changed}>
            {children}
          </SiteShell>
        </PanelProvider>
      </body>
    </html>
  );
}
