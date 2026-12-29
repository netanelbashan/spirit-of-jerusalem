"use client";

import { T } from "@/components/site/T";
import { useI18n } from "@/i18n";
import { Drop } from "./Drop";
import { Reveal } from "./Reveal";

/** The four stages of a custom piece, as one drop that is poured a little fuller each time. */
export function ProcessSteps() {
  const { t } = useI18n();
  const steps = t.home.process;
  return (
    <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((_, index) => (
        <li key={index}>
          <Reveal
            delay={index * 80}
            className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-5 lg:block"
          >
            <Drop level={(index + 1) / steps.length} label={index + 1} className="w-16 lg:w-24" />
            <div className="lg:mt-6">
              <h3 className="text-2xl lg:text-3xl">
                <T k={`home.process.${index}.title`} />
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                <T k={`home.process.${index}.body`} />
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
