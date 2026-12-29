"use client";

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
import type { Product } from "@/lib/catalog";
import { ProductsProvider } from "@/lib/products";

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
      <h1 className="text-4xl text-balance md:text-6xl">{t.common.notFoundTitle}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t.common.notFoundBody}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/shop" className="btn btn-solid">
          {t.home.ctaShop}
        </Link>
        <Link href="/" className="btn btn-line">
          {t.nav.home}
        </Link>
      </div>
    </div>
  );
}

/** Everything around a page: header, footer, bag, language and the floating buttons. */
export function SiteShell({ products, children }: { products: Product[]; children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ProductsProvider products={products}>
      <I18nProvider>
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
    </ProductsProvider>
  );
}
