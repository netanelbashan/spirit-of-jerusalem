"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { animateStage } from "@/lib/motion";
import { PIECES, pieceForPhoto, type Piece, type PieceName } from "@/lib/pieces";
import { cn } from "@/lib/utils";

interface DisplayProps {
  alt: string;
  /** Must give the display its size, usually an aspect ratio. */
  className?: string;
  /** Small thumbnails stay put. */
  still?: boolean;
  priority?: boolean;
}

const ORIGIN = { float: "50% 50%", stand: "50% 100%" } as const;

/** A finished piece with no photographed background: jewelry hangs from a rod, other pieces float. */
export function PieceDisplay({
  piece,
  alt,
  className,
  still = false,
  priority = false,
}: DisplayProps & { piece: PieceName }) {
  const ref = useRef<HTMLDivElement>(null);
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

/** A product photograph: shown as a cutout when there is one, otherwise as the uploaded photo. */
export function ProductImage({ src, ...display }: DisplayProps & { src: string | undefined }) {
  const piece = pieceForPhoto(src);
  if (piece) return <PieceDisplay piece={piece} {...display} />;
  return (
    <div className={cn("overflow-hidden bg-secondary", display.className)}>
      {src && (
        <img
          src={src}
          alt={display.alt}
          loading={display.priority ? "eager" : "lazy"}
          className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
        />
      )}
    </div>
  );
}
