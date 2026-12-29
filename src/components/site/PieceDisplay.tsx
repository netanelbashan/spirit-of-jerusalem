"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { animateStage } from "@/lib/motion";
import { PIECES, pieceForPhoto, type Piece, type PieceName } from "@/lib/pieces";
import type { Product } from "@/lib/catalog";
import { useEditing, useText } from "@/panel/edit/Content";
import { cn } from "@/lib/utils";

interface DisplayProps {
  alt: string;
  /** Must give the display its size, usually an aspect ratio. */
  className?: string;
  /** Small thumbnails stay put. */
  still?: boolean;
  priority?: boolean;
  /** The admin panel's name for this picture, which makes it replaceable while editing. */
  editKey?: string | number | undefined;
}

const editable = (editing: boolean, key: DisplayProps["editKey"]) =>
  editing && key
    ? { "data-k": String(key), "data-kind": "image", "data-label": "תמונה", tabIndex: 0 }
    : {};

/** The panel's name for a product's first, second or third picture. */
export const imageKey = ({ item }: Pick<Product, "item">, index = 0) =>
  item && `item:${item}:image${index ? index + 1 : ""}`;

const ORIGIN = { float: "50% 50%", stand: "50% 100%" } as const;

/** A finished piece with no photographed background: jewelry hangs from a rod, other pieces float. */
export function PieceDisplay({
  piece,
  alt,
  className,
  still = false,
  priority = false,
  editKey,
}: DisplayProps & { piece: PieceName }) {
  const ref = useRef<HTMLDivElement>(null);
  const editing = useEditing();
  const { move, ratio, parts }: Piece = PIECES[piece];

  useEffect(() => {
    if (still || !ref.current) return;
    return animateStage(ref.current);
  }, [still, piece]);

  return (
    <div ref={ref} className={cn("piece", className)}>
      {move === "swing" && <span className="piece-rod" aria-hidden="true" />}
      <span className="piece-stage" style={{ "--ratio": ratio } as CSSProperties}>
        {parts.map(({ image, x, w, y = 50, hole = [0.5, 0], cord }, index) => {
          const shape = image.height / image.width;
          const hangsDirectly = move === "swing" && cord === undefined;
          const above = hangsDirectly ? hole[1] : 0;
          return (
            <span
              key={image.url}
              data-move={move}
              className="piece-part"
              style={{
                left: `${x - w / 2}%`,
                width: `${w}%`,
                top: `${move === "swing" ? -above * w * shape * ratio : y - (w * shape * ratio) / 2}%`,
                transformOrigin:
                  move === "swing" ? `${hole[0] * 100}% ${above * 100}%` : ORIGIN[move],
              }}
            >
              {cord !== undefined && (
                <svg
                  className="pendant-cord piece-cord"
                  style={{ height: `${cord}cqh`, left: `${(hole[0] - 0.5) * 100}%` }}
                  viewBox="0 0 20 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M4 0 10 100 16 0" />
                </svg>
              )}
              <img
                {...(index === 0 && editable(editing, editKey))}
                src={image.url}
                alt={index === 0 ? alt : ""}
                width={image.width}
                height={image.height}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                draggable={false}
                style={cord === undefined ? {} : { marginTop: `${-hole[1] * shape * w}cqw` }}
              />
            </span>
          );
        })}
      </span>
    </div>
  );
}

/**
 * A product photograph: shown as a cutout when there is one, otherwise as the uploaded photo.
 * `whole` never crops the photo and puts nothing behind it, so an uploaded cutout works too.
 */
export function ProductImage({
  src,
  whole = false,
  ...display
}: DisplayProps & { src: string | undefined; whole?: boolean }) {
  const editing = useEditing();
  const piece = pieceForPhoto(src);
  if (piece) return <PieceDisplay piece={piece} {...display} />;
  return (
    <div className={cn("relative overflow-hidden", !whole && "bg-secondary", display.className)}>
      {!src && editing && display.editKey && (
        <span
          {...editable(editing, display.editKey)}
          role="button"
          className="pnx-noimg absolute inset-0"
        >
          להוסיף תמונה
        </span>
      )}
      {src && (
        <img
          {...editable(editing, display.editKey)}
          src={src}
          alt={display.alt}
          loading={display.priority ? "eager" : "lazy"}
          className={cn(
            "absolute inset-0 size-full transition-transform duration-[1600ms] ease-out group-hover:scale-105",
            whole ? "object-contain" : "object-cover",
          )}
        />
      )}
    </div>
  );
}

/** The places outside the lists that show one finished piece; the panel decides which. */
export type SitePlace = "doorCustom" | "doorShop" | "customHero" | `gallery${1 | 2 | 3 | 4 | 5}`;

export function SitePiece({ place, ...display }: DisplayProps & { place: SitePlace }) {
  const src = useText(`img.piece.${place}`);
  return <ProductImage whole src={src} editKey={`c:img.piece.${place}`} {...display} />;
}
