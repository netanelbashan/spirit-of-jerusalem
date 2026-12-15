import { Link } from "@tanstack/react-router";
import { bowl, plaqueSatin, seaShoreEarrings, shellRounds } from "@/lib/images";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const PHOTOS = [plaqueSatin, shellRounds, seaShoreEarrings, bowl];

/** Checkerboard of photographs and reasons; the photo side alternates on each row. */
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
        {t.home.why.map((reason, index) => (
          <div key={reason.title} className="grid border-border not-first:border-t md:grid-cols-2">
            <Reveal
              variant="img"
              className={cn("aspect-[4/3] bg-secondary", index % 2 === 1 && "md:order-2")}
            >
              <img
                src={PHOTOS[index]?.url}
                alt={reason.alt}
                loading="lazy"
                className="size-full object-cover object-[50%_40%]"
              />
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
        ))}
      </div>
    </section>
  );
}
