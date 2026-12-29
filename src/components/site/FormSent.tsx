"use client";

import { useI18n } from "@/i18n";
import { Sprig } from "./Botanical";

/** For a confirmation heading: moves the keyboard and screen reader to it once, when it appears. */
export const focusOnArrival = (node: HTMLElement | null) => node?.focus({ preventScroll: true });

const scrollToSelf = (node: HTMLElement | null) => node?.scrollIntoView({ block: "center" });

/**
 * Replaces a form once its message has opened in WhatsApp, and scrolls to itself so the
 * confirmation is seen. The link opens WhatsApp again in case the first window was blocked.
 */
export function FormSent({
  title,
  body,
  again,
  href,
  onAgain,
}: {
  title: string;
  body: string;
  again: string;
  href: string;
  onAgain: () => void;
}) {
  const { t } = useI18n();
  return (
    <div
      role="status"
      ref={scrollToSelf}
      className="flex flex-col items-start justify-center rounded-3xl border border-border bg-card p-10 md:p-14"
    >
      <Sprig />
      <h3 ref={focusOnArrival} tabIndex={-1} className="mt-6 text-4xl outline-none">
        {title}
      </h3>
      <p className="mt-4 text-muted-foreground">{body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={href}
          data-resend
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solid"
        >
          {t.common.openWhatsApp}
        </a>
        <button type="button" className="btn btn-line" onClick={onAgain}>
          {again}
        </button>
      </div>
    </div>
  );
}
