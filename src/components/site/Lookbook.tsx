import * as images from "@/lib/images";
import { useI18n } from "@/i18n";
import type { Dict } from "@/i18n/en";
import { whatsappLink } from "@/lib/site";
import { Reveal } from "./Reveal";

const PIECES = [
  "bookmarks",
  "petalBlock",
  "goldFlowers",
  "roseHearts",
  "botanicalTeardrop",
  "goldLeaf",
  "seaShoreEarrings",
  "botanicalDiamond",
  "pearlNecklace",
  "stoneTeardrop",
  "sandEarrings",
  "botanicalDrop",
  "shellRounds",
  "pearlEarrings",
  "sandHeart",
  "pearlDrop",
] as const satisfies readonly (keyof Dict["shop"]["look"])[];

/** Studio pieces without a price or stock record: each one opens a WhatsApp question instead of the bag. */
export function Lookbook() {
  const { t } = useI18n();
  return (
    <section
      id="more-pieces"
      aria-labelledby="look-title"
      className="mt-24 scroll-mt-20 border-t border-border bg-card md:mt-32"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="eyebrow">{t.shop.lookEyebrow}</p>
          <h2 id="look-title" className="mt-4 text-4xl md:text-5xl">
            {t.shop.lookTitle}
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{t.shop.lookBody}</p>
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
          {PIECES.map((key, index) => {
            const name = t.shop.look[key];
            return (
              <li key={key}>
                <Reveal delay={(index % 4) * 80}>
                  <a
                    href={whatsappLink(t.shop.askMessage + name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-secondary">
                      <img
                        src={images[key].url}
                        alt={name}
                        width={1080}
                        height={1350}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-xl leading-snug">{name}</h3>
                    <span className="mt-1 inline-block text-sm text-muted-foreground underline decoration-border underline-offset-4 group-hover:text-gold-deep">
                      {t.shop.lookAsk}
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
