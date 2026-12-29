"use client";

import { EImg, T } from "@/components/site/T";
import { useEffect, useRef } from "react";
import { useI18n } from "@/i18n";
import { useText } from "@/panel/edit/Content";
import { teardropCloseup, teardropCloseupSmall } from "@/lib/images";
import { isStill } from "@/lib/motion";

/** Where each note points, in % of the pendant, and the side of the screen its text sits on. */
const SPOTS = [
  { x: 50, y: 9, side: "right" },
  { x: 44, y: 34, side: "left" },
  { x: 78, y: 52, side: "right" },
  // Opposite the headline, which starts at the reading side.
  { x: 66, y: 86, side: "free" },
] as const;

/**
 * One pendant, as large as the screen allows, and what it is made of. On wide screens the section is
 * held while scrolling brings the pendant closer and the notes are drawn one after another; on phones
 * the same notes are a numbered list under the pendant.
 */
export function InsideDrop() {
  const { t, dir } = useI18n();
  const c = t.home.inside;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (isStill()) return;
      const rect = node.getBoundingClientRect();
      const room = rect.height - window.innerHeight;
      const progress = room > 40 ? Math.max(0, Math.min(1, -rect.top / room)) : 1;
      node.style.setProperty("--zoom", String(0.86 + progress * 0.2));
      node.dataset["notes"] = String(Math.min(SPOTS.length, Math.floor(progress * 4.6 + 0.6)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="inside-title"
      data-notes={SPOTS.length}
      className="site-zone inside relative bg-sea text-background"
    >
      <div className="inside-frame">
        <h2 id="inside-title" className="inside-title">
          <T k="home.inside.title" />
        </h2>
        <p className="inside-lead">
          <T k="home.inside.lead" />
        </p>
        <div className="inside-piece">
          <EImg
            k="c:img.home.inside"
            label="התליון הגדול"
            srcSet={
              useText("img.home.inside") !== teardropCloseup.url
                ? undefined
                : `${teardropCloseupSmall.url} ${teardropCloseupSmall.width}w, ${teardropCloseup.url} ${teardropCloseup.width}w`
            }
            sizes="(min-width: 64rem) 38vw, 78vw"
            alt={c.alt}
            width={teardropCloseup.width}
            height={teardropCloseup.height}
            loading="lazy"
          />
          <ol className="inside-notes">
            {SPOTS.map((spot, index) => {
              return (
                <li
                  key={index}
                  data-side={spot.side === "free" ? (dir === "rtl" ? "left" : "right") : spot.side}
                  data-index={index + 1}
                  style={{ "--x": `${spot.x}%`, "--y": `${spot.y}%` } as React.CSSProperties}
                >
                  <span className="inside-spot" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="inside-note">
                    <h3 className="text-2xl lg:text-3xl">
                      <T k={`home.inside.notes.${index}.title`} />
                    </h3>
                    <p className="mt-1 leading-relaxed text-background/85">
                      <T k={`home.inside.notes.${index}.body`} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
