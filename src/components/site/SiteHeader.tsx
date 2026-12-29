"use client";

import { T } from "@/components/site/T";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { MotionToggle } from "./MotionToggle";
import { logoSmall } from "@/lib/images";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useI18n } from "@/i18n";
import { useCart } from "@/lib/cart";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { t, locale, setLocale, currency, setCurrency } = useI18n();
  const { count } = useCart();
  const pathname = usePathname();
  const isHere = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/custom-preservation", label: "nav.custom" },
    { to: "/family-keepsakes", label: "nav.family" },
    { to: "/workshops", label: "nav.workshops" },
    { to: "/shop", label: "nav.shop" },
    { to: "/about", label: "nav.about" },
    { to: "/faq", label: "nav.faq" },
    { to: "/contact", label: "nav.contact" },
  ] as const;

  const toggles = (
    <div className="flex items-center gap-4 text-sm">
      <button
        type="button"
        onClick={() => setCurrency(currency === "ILS" ? "USD" : "ILS")}
        aria-label={`${t.nav.currency}: ${currency}`}
        className="link-line cursor-pointer py-1"
      >
        {currency === "ILS" ? "₪ ILS" : "$ USD"}
      </button>
      <button
        type="button"
        onClick={() => setLocale(locale === "en" ? "he" : "en")}
        lang={locale === "en" ? "he" : "en"}
        className="link-line cursor-pointer py-1"
      >
        {t.nav.language}
      </button>
    </div>
  );

  return (
    <>
      <div className="relative bg-navy px-12 py-2 text-center text-sm text-background/90">
        <span className="hidden sm:inline">
          <T k="common.announcement" />{" "}
        </span>
        <T k="common.announcementAsk" />{" "}
        <a
          href={whatsappLink(t.common.whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-background underline underline-offset-4"
        >
          <T k="common.whatsapp" />
        </a>
        <MotionToggle className="absolute end-1.5 top-1/2 -translate-y-1/2 md:end-4" />
      </div>
      <header
        className={cn(
          "sticky top-0 z-30 border-b transition-[background-color,border-color] duration-300",
          scrolled
            ? "border-border bg-background/92 backdrop-blur-md"
            : "border-transparent bg-background",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[padding] duration-300 md:px-10",
            scrolled ? "py-2.5" : "py-4",
          )}
        >
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 md:gap-3"
            aria-label="Spirit of Jerusalem"
          >
            <img
              src={logoSmall.url}
              alt=""
              width={96}
              height={96}
              className={cn(
                "shrink-0 rounded-full transition-[width,height] duration-300",
                scrolled ? "size-11" : "size-11 md:size-14",
              )}
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-serif text-lg md:text-xl">
                Spirit of Jerusalem
              </span>
              <span className="eyebrow block truncate text-base">
                <T k="common.tagline" />
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label={t.common.mainMenu}>
            {links.map((link) => (
              <Link
                key={link.to}
                href={link.to}
                className={cn(
                  "link-line py-1 text-base",
                  isHere(link.to) ? "text-gold-deep" : "text-foreground/80",
                )}
                aria-current={isHere(link.to) ? "page" : undefined}
              >
                <T k={link.label} />
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 md:gap-4">
            <div className="hidden md:block">{toggles}</div>
            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "he" : "en")}
              lang={locale === "en" ? "he" : "en"}
              className="min-h-11 cursor-pointer px-2 text-base md:hidden"
            >
              {locale === "en" ? "עב" : "EN"}
            </button>
            <Link
              href="/cart"
              aria-label={`${t.nav.bag} (${count})`}
              className="relative flex size-10 items-center justify-center rounded-full transition-colors duration-500 hover:bg-secondary"
            >
              <ShoppingBag className="size-5" strokeWidth={1.4} />
              {count > 0 && (
                <span className="absolute -end-0.5 -top-0.5 flex size-4.5 items-center justify-center rounded-full bg-gold-deep text-base font-medium text-background">
                  {count}
                </span>
              )}
            </Link>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label={t.nav.menu}
                  className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-secondary xl:hidden"
                >
                  <Menu className="size-5" strokeWidth={1.4} />
                </button>
              </SheetTrigger>
              <SheetContent
                side={locale === "he" ? "left" : "right"}
                className="bg-background px-8 pt-16"
              >
                <SheetTitle className="sr-only">
                  {t.nav.menu}
                </SheetTitle>
                <nav className="flex flex-col gap-5" aria-label={t.nav.menu}>
                  {[
                    { to: "/", label: "nav.home" } as const,
                    ...links,
                    { to: "/shipping-returns", label: "nav.shipping" } as const,
                  ].map((link) => (
                    <Link
                      key={link.to}
                      href={link.to}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "font-serif text-2xl",
                        pathname === link.to && "text-gold-deep",
                      )}
                      aria-current={pathname === link.to ? "page" : undefined}
                    >
                      <T k={link.label} />
                    </Link>
                  ))}
                </nav>
                <div className="mt-10 border-t border-border pt-6">{toggles}</div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
