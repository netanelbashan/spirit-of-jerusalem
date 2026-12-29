"use client";

import { ItemText, T } from "@/components/site/T";
import { useI18n } from "@/i18n";
import { usePieces } from "@/lib/site-data";
import { whatsappLink } from "@/lib/site";
import { ProductImage } from "./PieceDisplay";
import { Reveal } from "./Reveal";

/** Studio pieces without a price or stock record: each one opens a WhatsApp question instead of the bag. */
export function Lookbook() {
  const { t, locale } = useI18n();
  const pieces = usePieces();
  if (pieces.length === 0) return null;
  return (
    <section
      id="more-pieces"
      aria-labelledby="look-title"
      className="mt-24 scroll-mt-20 border-t border-border bg-card md:mt-32"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <h2 id="look-title" className="giant">
            <T k="shop.lookTitle" />
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            <T k="shop.lookBody" />
          </p>
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
          {pieces.map((piece, index) => {
            const name = piece.title[locale] || piece.title.he || piece.title.en;
            return (
              <li key={piece.item ?? index}>
                <Reveal delay={(index % 4) * 80}>
                  <a
                    href={whatsappLink(t.shop.askMessage + name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <ProductImage
                      src={piece.image}
                      alt={name}
                      className="aspect-[4/5]"
                      editKey={piece.item && `item:${piece.item}:image`}
                    />
                    <h3 className="mt-4 font-serif text-xl leading-snug">
                      <ItemText of={piece} field="title" />
                    </h3>
                    <span className="mt-1 inline-block text-sm text-muted-foreground underline decoration-border underline-offset-4 group-hover:text-gold-deep">
                      <T k="shop.lookAsk" />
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
