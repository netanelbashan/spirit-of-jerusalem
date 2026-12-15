import { useI18n } from "@/i18n";
import { Reveal } from "./Reveal";

/** The four stages of a custom piece, in order. */
export function ProcessSteps() {
  const { t } = useI18n();
  return (
    <ol className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {t.home.process.map((step, index) => (
        <li key={step.title}>
          <Reveal
            delay={index * 80}
            className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 lg:block"
          >
            <span className="flex size-12 items-center justify-center rounded-full border border-gold font-serif text-xl text-gold-deep">
              {index + 1}
            </span>
            <div className="lg:mt-5">
              <h3 className="text-2xl">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
