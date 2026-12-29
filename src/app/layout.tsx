import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../styles.css";
import { SiteShell } from "@/components/site/SiteShell";
import { PRODUCTS } from "@/data/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Spirit of Jerusalem | Art of the Soul",
  description:
    "Handcrafted resin artistry preserving wedding memories and the nature of Israel as keepsakes, jewelry and Judaica.",
  icons: { icon: { url: "/favicon.png", type: "image/png" } },
};

const FONTS =
  "https://fonts.googleapis.com/css2?family=Assistant:wght@400;500;600&family=Bellefair&display=swap";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="js" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} />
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
        <SiteShell products={PRODUCTS}>{children}</SiteShell>
      </body>
    </html>
  );
}
