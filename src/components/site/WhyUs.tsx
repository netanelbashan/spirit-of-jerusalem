import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { PieceDisplay } from "./PieceDisplay";

const SHOWN = ["petalBlock", "shellRounds", "seaShoreEarrings", "bowl"] as const;

/**
 * Four reasons beside one showcase: the piece in it changes with the reason being read.
 * On phones there is no room for a showcase, so each reason carries its own piece.
 */
export function WhyUs() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...(listRef.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-50% 0px -49% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="why-title" className="lg:grid lg:grid-cols-[0.9fr_1.1fr]">
      <div className="hidden bg-aqua lg:block">
        <div className="sticky top-[4.5rem] h-[calc(100svh-4.5rem)]" aria-hidden="true">
          {SHOWN.map((piece, index) => (
            <div
              key={piece}
              className={cn(
                "absolute inset-x-12 top-0 bottom-0 flex items-center transition-opacity duration-500 xl:inset-x-20",
                index !== active && "opacity-0",
              )}
            >
              <PieceDisplay piece={piece} alt="" className="aspect-[5/4] w-full" />
            </div>
          ))}
        </div>
      </div>
      <div className="px-5 md:px-10 lg:px-16 xl:pe-[max(4rem,calc((100vw-80rem)/2+2.5rem))]">
        <h2 id="why-title" className="giant pt-16 text-balance md:pt-24">
          {t.home.whyTitle}
        </h2>
        <ol ref={listRef} className="pb-12 lg:pb-24">
          {t.home.why.map((reason, index) => (
            <li
              key={reason.title}
              className="py-10 lg:flex lg:min-h-[58svh] lg:flex-col lg:justify-center"
            >
              <div className="mb-8 bg-aqua px-6 py-8 lg:hidden">
                <PieceDisplay
                  piece={SHOWN[index % SHOWN.length] ?? "bowl"}
                  alt={reason.alt}
                  className="aspect-[4/3]"
                />
              </div>
              <h3 className="text-4xl text-balance md:text-6xl">{reason.title}</h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty">{reason.body}</p>
              {index === 0 && (
                <Link to="/custom-preservation" className="btn btn-line mt-8 self-start">
                  {t.home.pathCustomCta}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
