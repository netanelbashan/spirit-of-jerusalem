"use client";

import { T } from "@/components/site/T";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import {
  isMeasured,
  onConsentChange,
  readConsent,
  setConsent,
  trackPage,
  trackWhatsAppLink,
} from "@/lib/analytics";
import { useProducts } from "@/lib/site-data";
import { pageTitle } from "./PageTitle";

const useConsent = () =>
  useSyncExternalStore(onConsentChange, readConsent, () => "denied" as const);
const useMeasured = () => useSyncExternalStore(onConsentChange, isMeasured, () => false);

/** Counts visits once the visitor agrees, and asks them the first time. */
export function Analytics() {
  const { t } = useI18n();
  const consent = useConsent();
  const measured = useMeasured();
  const products = useProducts();
  const pathname = usePathname();

  useEffect(() => {
    // One language for the reports, so a page is not counted under two names.
    if (consent === "granted") trackPage(pageTitle(pathname, en, "en", products));
  }, [consent, pathname, products]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest('a[href*="wa.me"]');
      // Reopening a message that was already sent is not a new enquiry.
      if (link && !link.hasAttribute("data-resend")) trackWhatsAppLink();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!measured || consent) return null;
  return (
    <section
      aria-label={t.common.analyticsTitle}
      className="fixed inset-x-4 bottom-4 z-[45] rounded-2xl border border-border bg-card p-5 shadow-lg shadow-navy/20 sm:inset-x-auto sm:start-5 sm:bottom-5 sm:max-w-sm"
    >
      <p className="font-serif text-xl">
        <T k="common.analyticsTitle" />
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        <T k="common.analyticsBody" />
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className="btn btn-line" onClick={() => setConsent("denied")}>
          <T k="common.analyticsNo" />
        </button>
        <button type="button" className="btn btn-line" onClick={() => setConsent("granted")}>
          <T k="common.analyticsYes" />
        </button>
      </div>
    </section>
  );
}

/** Footer link that brings the question back, so a choice can be changed. */
export function AnalyticsChoice() {
  const { t } = useI18n();
  const consent = useConsent();
  if (!useMeasured() || !consent) return null;
  return (
    <button
      type="button"
      onClick={() => setConsent(null)}
      className="link-line w-fit cursor-pointer text-start text-background/90"
    >
      <T k="common.analyticsChange" />
    </button>
  );
}
