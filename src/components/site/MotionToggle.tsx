"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { useI18n } from "@/i18n";
import { isStill, onStillChange, restoreMotionChoice, setStill } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Stops every moving piece on the site; hidden when the device already asks for reduced motion. */
export function MotionToggle({ className }: { className?: string }) {
  const { t } = useI18n();
  const still = useSyncExternalStore(onStillChange, isStill, () => false);
  useEffect(restoreMotionChoice, []);
  const label = still ? t.common.playMotion : t.common.pauseMotion;
  const Icon = still ? Play : Pause;
  return (
    <button
      type="button"
      onClick={() => setStill(!still)}
      aria-label={label}
      title={label}
      className={cn(
        "flex size-9 cursor-pointer items-center justify-center rounded-full text-background/85 hover:text-background motion-reduce:hidden",
        className,
      )}
    >
      <Icon className="size-4" strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
