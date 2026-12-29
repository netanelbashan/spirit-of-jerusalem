"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { FamilyPiece } from "@/lib/catalog";
import { animateStage } from "@/lib/motion";
import { cn } from "@/lib/utils";

const DROP = "M120 44C148 84 190 118 190 168a70 70 0 0 1-140 0C50 118 92 84 120 44Z";
const HEART =
  "M120 236C70 198 42 164 42 124c0-28 20-48 44-48 15 0 27 8 34 21 7-13 19-21 34-21 24 0 44 20 44 48 0 40-28 74-78 112Z";

/** The cord runs from the top edge down to where each shape is pierced. */
const cord = (end: number) => (
  <>
    <path
      d={`M112 0 120 ${end} 128 0`}
      fill="none"
      stroke="oklch(0.42 0.05 55)"
      strokeWidth="1.5"
    />
    <circle cx="120" cy={end} r="3.5" fill="none" stroke="var(--navy)" strokeWidth="1.5" />
  </>
);
const resin = { fill: "var(--card)", stroke: "var(--navy)", strokeWidth: 2 } as const;
const flecks = (points: [number, number, number][]) =>
  points.map(([x, y, turn]) => (
    <path
      key={`${x}-${y}`}
      d="M-5 0 0-4 5-1 1 4Z"
      transform={`translate(${x} ${y}) rotate(${turn})`}
      fill="var(--gold)"
    />
  ));

const DRAWINGS: Record<FamilyPiece, ReactNode> = {
  // A tied lock of hair in a teardrop.
  hair: (
    <>
      <path d={DROP} {...resin} />
      {cord(60)}
      <g fill="none" stroke="var(--gold-deep)" strokeWidth="2.4" strokeLinecap="round">
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M120 122C${100 + i * 10} 148 ${146 + i * 9} 172 ${122 + i * 1.5} 208`}
          />
        ))}
        <path d="M122 206c-5 11-20 10-20-1 0-7 9-9 12-3" />
        {[-2, -1, 0, 1, 2].map((i) => (
          <path key={i} d={`M120 120Q${119 + i * 4} 106 ${120 + i * 8} ${98 + Math.abs(i) * 3}`} />
        ))}
      </g>
      <g fill="var(--turquoise)" stroke="var(--navy)" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M120 121c-10-13-27-12-25-1 1 10 16 10 25 1Zm0 0c10-13 27-12 25-1-1 10-16 10-25 1Z" />
        <path d="m118 124-9 22 8-4 4-17Zm4 0 10 21-8-3-5-17Z" />
        <circle cx="120" cy="121" r="4.5" />
      </g>
    </>
  ),
  // A milk tooth in a heart.
  teeth: (
    <>
      <path d={HEART} {...resin} />
      {cord(106)}
      {flecks([
        [74, 120, 10],
        [86, 162, 50],
        [160, 110, 80],
        [166, 148, 20],
        [142, 188, 60],
        [104, 196, 5],
      ])}
      <path
        d="M92 126c0-22 18-25 28-17 10-8 28-5 28 17 0 18-7 24-9 43-2 14-11 14-13 0-1-10-11-10-12 0-2 14-11 14-13 0-2-19-9-25-9-43Z"
        fill="white"
        stroke="var(--navy)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M102 122c0-6 4-9 9-9"
        fill="none"
        stroke="var(--turquoise)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  // Sea, sand, a shell and a dried flower in a round pendant.
  trip: (
    <>
      <clipPath id="trip-round">
        <circle cx="120" cy="150" r="76" />
      </clipPath>
      <g clipPath="url(#trip-round)">
        <rect x="40" y="70" width="160" height="160" fill="var(--turquoise)" />
        <path d="M30 168c24-16 44-12 64-4s46 8 64-6 34-12 52-6v90H30Z" fill="oklch(0.84 0.07 78)" />
        <path
          d="M30 166c24-16 44-12 64-4s46 8 64-6 34-12 52-6"
          fill="none"
          stroke="white"
          strokeWidth="5"
        />
        {[
          [64, 190],
          [78, 206],
          [98, 186],
          [112, 212],
          [134, 218],
          [172, 182],
          [180, 198],
          [156, 206],
          [90, 220],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="var(--gold-deep)" opacity="0.55" />
        ))}
        <g fill="none" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round">
          <path d="M88 178c2-24 0-44-6-66M86 146c-8-2-14-8-16-16M87 138c8-3 12-9 13-17" />
        </g>
        {[
          [82, 108],
          [69, 127],
          [101, 118],
        ].map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="6"
            fill="var(--gold)"
            stroke="var(--navy)"
            strokeWidth="1.5"
          />
        ))}
        <g
          transform="rotate(24 142 178)"
          stroke="var(--navy)"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M142 134c16 18 20 34 14 50-3 8-25 8-28 0-6-16-2-32 14-50Z" fill="white" />
          <path d="M134 152c6 4 12 4 17 0M129 168c8 5 19 5 27 0" fill="none" />
        </g>
      </g>
      <circle cx="120" cy="150" r="76" fill="none" stroke="var(--navy)" strokeWidth="2" />
      {cord(84)}
    </>
  ),
  // An ultrasound print beside a hospital bracelet, in a standing block.
  ultrasound: (
    <>
      <path
        d="m28 70 14-12h170l-14 12Zm170 0 14-12v146l-14 14Z"
        fill="var(--turquoise-soft)"
        stroke="var(--navy)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="28" y="70" width="170" height="148" {...resin} />
      <g transform="rotate(-4 82 138)">
        <rect x="42" y="88" width="80" height="98" fill="var(--navy)" />
        <path d="M76 98h12l26 66c-18 12-46 12-64 0Z" fill="oklch(0.62 0.02 250)" />
        <path
          d="M72 150c-6-10 0-22 11-22 9 0 13 7 11 14 8 1 12 8 9 14-6 8-25 6-31-6Z"
          fill="oklch(0.93 0.01 250)"
        />
        <path
          d="M92 144c3 3 3 7 0 10"
          fill="none"
          stroke="oklch(0.62 0.02 250)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <g fill="none" stroke="var(--navy)" strokeWidth="2">
        <ellipse cx="158" cy="142" rx="26" ry="34" fill="none" strokeWidth="15" />
        <ellipse cx="158" cy="142" rx="26" ry="34" stroke="white" strokeWidth="11" />
        <rect x="138" y="162" width="40" height="24" rx="4" fill="white" />
      </g>
      <path
        d="M158 181c-7-5-10-8-10-12 0-5 7-6 10-1 3-5 10-4 10 1 0 4-3 7-10 12Z"
        fill="var(--rose)"
        stroke="var(--navy)"
        strokeWidth="1.5"
      />
      {flecks([
        [46, 204, 10],
        [104, 204, 60],
        [134, 92, 30],
        [184, 88, 70],
        [128, 198, 0],
      ])}
    </>
  ),
};

/** Line drawings of possible keepsakes. They stand in until there are photographs of finished pieces. */
export function KeepsakeDrawing({ piece, className }: { piece: FamilyPiece; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => (ref.current ? animateStage(ref.current) : undefined), []);
  const standing = piece === "ultrasound";
  return (
    <span ref={ref} className={cn("block w-full", className)}>
      <svg
        data-move={standing ? "stand" : "swing"}
        viewBox="0 0 240 250"
        aria-hidden="true"
        className="w-full overflow-visible"
        style={{ transformOrigin: standing ? "50% 100%" : "50% 0" }}
      >
        {DRAWINGS[piece]}
      </svg>
    </span>
  );
}
