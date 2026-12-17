import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import { PIECES } from "@/lib/pieces";
import { cn } from "@/lib/utils";
import { PieceDisplay } from "./PieceDisplay";
import { Reveal } from "./Reveal";

const SHOWN = ["plaqueSatin", "shellRounds", "seaShoreEarrings", "bowl"] as const;

/** Checkerboard of pieces and reasons; the piece side alternates on each row. */
export function WhyUs() {
  const { t } = useI18n();
  return (
    <section aria-labelledby="why-title" className="border-t border-border">
      <Reveal className="mx-auto max-w-4xl px-5 py-16 text-center md:px-10 md:py-24">
        <p className="eyebrow">{t.home.whyEyebrow}</p>
        <h2 id="why-title" className="mt-4 text-4xl text-balance md:text-6xl">
          {t.home.whyTitle}
        </h2>
      </Reveal>
      <div className="border-y border-border">
        {t.home.why.map((reason, index) => {
          const piece = SHOWN[index % SHOWN.length] ?? "bowl";
          return (
            <div
              key={reason.title}
              className="grid border-border not-first:border-t md:grid-cols-2"
            >
              <Reveal
                className={cn(
                  "bg-stone px-6 pb-8 md:px-12 md:pb-12",
                  // Jewelry hangs from the edge of its panel.
                  PIECES[piece].move !== "swing" && "pt-8 md:pt-12",
                  index % 2 === 1 && "md:order-2",
                )}
              >
                <PieceDisplay piece={piece} alt={reason.alt} className="aspect-[4/3]" />
              </Reveal>
              <div className="flex items-center bg-card px-6 py-12 md:px-12 lg:px-20">
                <Reveal className="max-w-md">
                  <h3 className="text-3xl text-balance md:text-5xl">{reason.title}</h3>
                  <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
                    {reason.body}
                  </p>
                  {index === 0 && (
                    <Link to="/custom-preservation" className="btn btn-line mt-8">
                      {t.home.pathCustomCta}
                    </Link>
                  )}
                </Reveal>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
