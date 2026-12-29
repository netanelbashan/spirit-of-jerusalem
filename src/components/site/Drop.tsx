"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/** The studio's shape: a drop of resin, as in its own pendants. Viewbox 0 0 100 132. */
export const DROP_PATH = "M50 2C66 34 96 58 96 88a46 43 0 0 1-92 0C4 58 34 34 50 2Z";

/** A drop outline that can be poured: `level` is how full it is, from 0 to 1. */
export function Drop({
  level = 0,
  label,
  className,
}: {
  level?: number;
  label?: string | number;
  className?: string;
}) {
  const id = useId();
  const top = 130 - level * 108;
  return (
    <svg viewBox="0 0 100 132" aria-hidden="true" className={cn("overflow-visible", className)}>
      <clipPath id={id}>
        <path d={DROP_PATH} />
      </clipPath>
      {level > 0 && (
        <g clipPath={`url(#${id})`}>
          <path
            className="drop-resin"
            d={`M-60 ${top}q20-9 40 0t40 0 40 0 40 0 40 0 40 0V140H-60Z`}
            fill="var(--turquoise)"
          />
        </g>
      )}
      <path d={DROP_PATH} fill="none" stroke="currentColor" strokeWidth="2.5" />
      {label !== undefined && (
        <text
          x="50"
          y="103"
          textAnchor="middle"
          fontSize="46"
          fill="currentColor"
          className="font-serif"
        >
          {label}
        </text>
      )}
    </svg>
  );
}

/** A rubber-stamp mark that closes a corner: the studio's name around its drop. */
export function Stamp({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 200 200"
      direction="ltr"
      aria-hidden="true"
      className={cn("stamp", className)}
    >
      <defs>
        <path id={id} d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="96" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="66" strokeWidth="1.25" />
      </g>
      <g className="stamp-ring">
        <text fill="currentColor" fontSize="16.5" fontWeight="600" letterSpacing="2.1">
          <textPath href={`#${id}`} textLength="470" lengthAdjust="spacing">
            SPIRIT OF JERUSALEM · HANDMADE IN RESIN ·
          </textPath>
        </text>
      </g>
      <svg x="66" y="52" width="68" height="90" viewBox="0 0 100 132">
        <path d={DROP_PATH} fill="none" stroke="currentColor" strokeWidth="4" />
        <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M50 116C47 96 52 80 47 62M49 92c-10-3-16-11-17-21M50 82c11-3 17-11 19-22" />
        </g>
        <g fill="currentColor">
          <circle cx="47" cy="58" r="7" />
          <circle cx="31" cy="68" r="6" />
          <circle cx="70" cy="57" r="6" />
        </g>
      </svg>
    </svg>
  );
}
