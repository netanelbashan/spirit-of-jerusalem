import { cn } from "@/lib/utils";

const LAND = "M0 78C160 48 300 96 470 84S760 40 930 62s250 46 510 8V164H0Z";
const EDGE = "M-80 74C120 52 280 104 470 92S770 46 940 70s280 44 600 6";

/**
 * The seam between two areas is a beach: the sea of the area above laps over the land below.
 * Place it last inside a positioned section. `land` is the colour of what comes next.
 * With `flip` the land is above and the sea below, for the footer.
 */
export function Shoreline({
  sea,
  land,
  flip = false,
  className,
}: {
  sea: string;
  land: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("shoreline", flip ? "shoreline-flip" : "bottom-0", className)}
    >
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
        <path d={LAND} fill={land} />
      </svg>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="tide">
        <path d={`${EDGE}V-160H-80Z`} fill={sea} opacity="0.55" />
        <path d={EDGE} className="foam" />
      </svg>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="tide tide-late">
        <path d={`${EDGE}V-160H-80Z`} fill={sea} opacity="0.45" />
        <path d={EDGE} className="foam foam-thin" />
      </svg>
    </div>
  );
}
