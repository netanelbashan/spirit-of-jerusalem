import type { ReactNode } from "react";
import { HangingPendants, type PendantSet } from "./HangingPendants";

/** Inner page header: title on the wall, with a piece or two hanging beside it. */
export function PageHero({
  title,
  lead,
  pendants,
  children,
}: {
  title: string;
  lead?: string;
  pendants: PendantSet;
  children?: ReactNode;
}) {
  return (
    <section className="overflow-clip bg-stone">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_7.5rem] gap-x-4 px-5 md:grid-cols-[minmax(0,1fr)_14rem] md:px-10 lg:min-h-[21rem] lg:grid-cols-[minmax(0,1fr)_30rem] lg:grid-rows-[minmax(3rem,1fr)_auto_auto_minmax(3rem,1fr)] lg:gap-x-10">
        <h1 className="min-w-0 self-center pt-9 pb-5 text-[clamp(2.5rem,4.6vw,4.5rem)] leading-[1.05] text-balance lg:row-start-2 lg:self-end lg:pt-0 lg:pb-0">
          {title}
        </h1>
        {/* The stage measures itself with container units, so it needs a settled size rather than a stretched one. */}
        <div className="relative min-h-44 lg:col-start-2 lg:row-span-4 lg:row-start-1">
          <HangingPendants set={pendants} className="pendant-stage-fill" />
        </div>
        <div className="col-span-2 pb-9 lg:col-span-1 lg:row-start-3 lg:pb-0">
          {lead && (
            <p className="max-w-xl text-lg leading-relaxed text-pretty md:text-xl lg:pt-5">
              {lead}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
