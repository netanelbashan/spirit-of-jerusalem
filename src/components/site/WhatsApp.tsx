"use client";

import { T } from "@/components/site/T";
import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-5", className)}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.53 4.4c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.4-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43l-.48-.01Z" />
    </svg>
  );
}

/** Floating consultation button, on every public page. */
export function WhatsAppFab() {
  const { t } = useI18n();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Step aside while the page shows its own WhatsApp button.
      const another = [...document.querySelectorAll('main a.btn[href*="wa.me"]')].some((link) => {
        const { top, bottom } = link.getBoundingClientRect();
        return bottom > 0 && top < window.innerHeight;
      });
      setShown(window.scrollY > 480 && !another);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(t.common.whatsappGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsapp}
      className={cn(
        "wa-fab group fixed end-4 bottom-4 z-40 flex items-center rounded-full bg-whatsapp p-3 text-background shadow-lg shadow-navy/20 transition-[opacity,transform,visibility,padding,gap] duration-300 hover:gap-2 hover:pe-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:end-5 md:bottom-5 md:p-3.5",
        shown ? "visible" : "invisible translate-y-4 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-6" />
      <span className="max-w-0 overflow-hidden text-sm font-medium whitespace-nowrap transition-[max-width] duration-300 group-hover:max-w-48">
        <T k="common.whatsapp" />
      </span>
    </a>
  );
}

export function WhatsAppButton({
  message,
  label,
  className,
}: {
  message: string;
  label?: ReactNode;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("btn", !className?.includes("btn-solid") && "btn-line", className)}
    >
      <WhatsAppIcon />
      {label ?? <T k="common.whatsapp" />}
    </a>
  );
}
