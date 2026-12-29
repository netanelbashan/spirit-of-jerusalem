"use client";

import { T } from "@/components/site/T";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Analytics } from "./Analytics";
import { PageTitle } from "./PageTitle";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { WhatsAppFab } from "./WhatsApp";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider, useI18n } from "@/i18n";
import { CartProvider } from "@/lib/cart";
import { SiteDataProvider, type SiteData } from "@/lib/site-data";

function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-background"
    >
      {t.common.skipToContent}
    </a>
  );
}

export function NotFoundView() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-4xl text-balance md:text-6xl">
        <T k="common.notFoundTitle" />
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        <T k="common.notFoundBody" />
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/shop" className="btn btn-solid">
          <T k="home.ctaShop" />
        </Link>
        <Link href="/" className="btn btn-line">
          <T k="nav.home" />
        </Link>
      </div>
    </div>
  );
}

/** Everything around a page: header, footer, bag, language and the floating buttons. */
export function SiteShell({
  data,
  changed,
  children,
}: {
  data: SiteData;
  changed: Record<string, string>;
  children: ReactNode;
}) {
  const pathname = usePathname();
  // The design system screen of the admin panel sits in this layout, for the site's fonts and colours.
  if (pathname.startsWith("/admin")) return children;
  return (
    <SiteDataProvider data={data}>
      <I18nProvider changed={changed}>
        <CartProvider>
          <PageTitle />
          <SkipLink />
          <SiteHeader />
          <main id="main" key={pathname} className="overflow-x-clip page-enter min-h-[60vh]">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppFab />
          <Analytics />
          <Toaster position="bottom-center" mobileOffset={{ bottom: 96 }} />
        </CartProvider>
      </I18nProvider>
    </SiteDataProvider>
  );
}
