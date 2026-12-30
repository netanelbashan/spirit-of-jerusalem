"use client";

import { T } from "@/components/site/T";
import Link from "next/link";
import { AnalyticsChoice } from "./Analytics";
import { Stamp } from "./Drop";
import { Shoreline } from "./Shoreline";
import { logoSmall } from "@/lib/images";
import { useI18n } from "@/i18n";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="relative mt-16 bg-navy text-background md:mt-24">
      <Shoreline flip sea="var(--navy)" land="var(--footer-land, var(--background))" />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 pt-32 pb-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-10 md:pt-48 md:pb-16">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-4">
            <img
              src={logoSmall.url}
              alt=""
              width={96}
              height={96}
              loading="lazy"
              className="size-16 rounded-full"
            />
            <div>
              <p className="font-serif text-2xl">Spirit of Jerusalem</p>
              <p className="text-sm text-gold">
                <T k="common.tagline" />
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm leading-relaxed text-background/70">
            <T k="common.footerLine" />
          </p>
          <p className="mt-6 font-serif text-xl text-gold">
            <T k="common.motto" />
          </p>
        </div>
        <nav aria-label={t.common.explore} className="flex flex-col gap-3">
          <p className="mb-1 text-gold">
            <T k="common.explore" />
          </p>
          <Link href="/custom-preservation" className="link-line w-fit text-background/90">
            <T k="nav.custom" />
          </Link>
          <Link href="/family-keepsakes" className="link-line w-fit text-background/90">
            <T k="nav.family" />
          </Link>
          <Link href="/workshops" className="link-line w-fit text-background/90">
            <T k="nav.workshops" />
          </Link>
          <Link href="/shop" className="link-line w-fit text-background/90">
            <T k="nav.shop" />
          </Link>
          <Link href="/about" className="link-line w-fit text-background/90">
            <T k="nav.about" />
          </Link>
          <Link href="/faq" className="link-line w-fit text-background/90">
            <T k="nav.faq" />
          </Link>
        </nav>
        <nav aria-label={t.common.studio} className="flex flex-col gap-3">
          <p className="mb-1 text-gold">
            <T k="common.studio" />
          </p>
          <Link href="/contact" className="link-line w-fit text-background/90">
            <T k="nav.contact" />
          </Link>
          <Link href="/shipping-returns" className="link-line w-fit text-background/90">
            <T k="nav.shipping" />
          </Link>
          <a
            href={whatsappLink(t.common.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line w-fit text-background/90"
          >
            WhatsApp{" "}
            <span dir="ltr" className="whitespace-nowrap">
              {WHATSAPP_DISPLAY}
            </span>
          </a>
          <AnalyticsChoice />
        </nav>
      </div>
      <div className="mx-auto flex max-w-[100rem] items-end justify-between gap-6 px-5 md:px-10">
        <p
          dir="ltr"
          aria-hidden="true"
          className="font-serif text-[12.4vw] leading-[0.85] whitespace-nowrap xl:text-[min(10.6vw,10.6rem)]"
        >
          Spirit of Jerusalem
        </p>
        <Stamp className="mb-4 hidden size-36 shrink-0 rotate-12 text-gold xl:block" />
      </div>
      <div className="mx-auto flex max-w-[100rem] flex-wrap gap-x-8 gap-y-2 px-5 pt-8 pb-6 text-background/75 md:px-10">
        <p>
          © Spirit of Jerusalem. <T k="common.rights" />
        </p>
        <p>
          <T k="common.credit" />{" "}
          <a
            href="https://bashandigital.com"
            target="_blank"
            rel="noopener"
            className="link-line text-background"
          >
            Bashan Digital
          </a>
        </p>
      </div>
    </footer>
  );
}
