import { cn } from "@/lib/utils";

/** A delicate hand-drawn sprig used as a quiet divider. */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      aria-hidden="true"
      className={cn("h-8 w-24 text-gold", className)}
    >
      <path d="M4 20h112" stroke="currentColor" strokeWidth="0.6" />
      <path
        d="M60 20c-4-9-12-12-18-10 2 7 9 11 18 10Zm0 0c4-9 12-12 18-10-2 7-9 11-18 10Zm0 0c-4 8-11 10-16 8 2-6 8-9 16-8Zm0 0c4 8 11 10 16 8-2-6-8-9-16-8Z"
        stroke="currentColor"
        strokeWidth="0.7"
        fill="none"
      />
      <circle cx="60" cy="20" r="1.4" fill="currentColor" />
    </svg>
  );
}
