"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { KitSize } from "@/lib/catalog";
import { animateStage } from "@/lib/motion";
import { cn } from "@/lib/utils";

const SHAPES = {
  drop: "M0-36C14-16 34 0 34 22A34 30 0 0 1-34 22C-34 0-14-16 0-36Z",
  heart:
    "M0 38C-26 18-38 2-38-14c0-13 9-22 20-22 8 0 14 4 18 11 4-7 10-11 18-11 11 0 20 9 20 22C38 2 26 18 0 38Z",
  round: "M0-34a34 34 0 1 0 0 68 34 34 0 0 0 0-68Z",
} as const;

const SEA = "var(--turquoise)";
const SAND = "oklch(0.84 0.07 78)";
const CLEAR = "white";

type Cast = [shape: keyof typeof SHAPES, fill: string, x: number, y: number, scale: number];

/** What lies in the mould: one large piece, a pair, or enough for everyone. */
const CASTS: Record<KitSize, Cast[]> = {
  solo: [["drop", SEA, 220, 112, 1.55]],
  couple: [
    ["heart", CLEAR, 176, 112, 0.98],
    ["heart", SEA, 264, 112, 0.98],
  ],
  group: [
    ["drop", SEA, 162, 74, 0.68],
    ["round", SAND, 220, 74, 0.68],
    ["heart", CLEAR, 278, 74, 0.68],
    ["round", CLEAR, 162, 150, 0.68],
    ["heart", SEA, 220, 150, 0.68],
    ["drop", SAND, 278, 150, 0.68],
  ],
};

const sprig = (
  <g fill="none" stroke="var(--gold-deep)" strokeWidth="2.5" strokeLinecap="round">
    <path d="M2 18C0 6 1-6-2-18M0 4c-6-2-10-7-11-12M1-2c6-2 9-6 10-12" />
    <g fill="var(--gold)" stroke="none">
      <circle cx="-2" cy="-19" r="5" />
      <circle cx="-12" cy="-9" r="4.5" />
      <circle cx="12" cy="-15" r="4.5" />
    </g>
  </g>
);

const floating = (key: string, x: number, y: number, children: ReactNode) => (
  <g key={key} transform={`translate(${x} ${y})`}>
    <g data-move="float" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      {children}
    </g>
  </g>
);

/** An open craft kit seen from above. Drawn, because the finished kits have not been photographed yet. */
export function KitDrawing({ size, className }: { size: KitSize; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => (ref.current ? animateStage(ref.current) : undefined), []);
  return (
    <span ref={ref} className={cn("block w-full", className)}>
      <svg viewBox="0 0 340 224" aria-hidden="true" className="w-full overflow-visible">
        <g stroke="var(--navy)" strokeWidth="2">
          <rect x="6" y="6" width="328" height="212" rx="14" fill="oklch(0.8 0.055 75)" />
          <rect x="18" y="18" width="92" height="188" rx="8" fill="var(--stone)" />
          <rect x="122" y="18" width="200" height="188" rx="8" fill="var(--card)" />
        </g>
        {floating("sprig", 64, 52, <g transform="rotate(14) scale(1.15)">{sprig}</g>)}
        {floating(
          "sand",
          64,
          112,
          <g stroke="var(--navy)" strokeWidth="2">
            <circle r="25" fill="white" />
            <circle r="18" fill={SAND} strokeWidth="1.5" />
            <g fill="var(--gold-deep)" stroke="none" opacity="0.6">
              <circle cx="-6" cy="-5" r="2" />
              <circle cx="5" cy="3" r="2" />
              <circle cx="-3" cy="8" r="2" />
              <circle cx="8" cy="-7" r="2" />
            </g>
          </g>,
        )}
        {floating(
          "shell",
          64,
          172,
          <g transform="rotate(38)" stroke="var(--navy)" strokeWidth="2" strokeLinejoin="round">
            <path d="M0-22c13 15 17 27 12 38-3 6-21 6-24 0-5-11-1-23 12-38Z" fill="white" />
            <path d="M-7-6c5 3 10 3 14 0M-11 7c7 4 16 4 22 0" fill="none" />
          </g>,
        )}
        {CASTS[size].map(([shape, fill, x, y, scale], index) =>
          floating(
            `${shape}-${index}`,
            x,
            y,
            <g transform={`scale(${scale})`}>
              <path
                d={SHAPES[shape]}
                fill={fill}
                stroke="var(--navy)"
                strokeWidth={2 / scale}
                strokeLinejoin="round"
              />
              <g transform={`translate(0 ${shape === "heart" ? 4 : 8}) scale(0.82)`}>{sprig}</g>
              {shape !== "heart" && (
                <circle
                  cy="-22"
                  r="3.5"
                  fill="var(--card)"
                  stroke="var(--navy)"
                  strokeWidth="1.5"
                />
              )}
            </g>,
          ),
        )}
      </svg>
    </span>
  );
}
