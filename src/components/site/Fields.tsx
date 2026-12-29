"use client";

import { T } from "@/components/site/T";
import { CalendarDays, Minus, Plus } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useI18n } from "@/i18n";

const pad = (value: number) => String(value).padStart(2, "0");
const toIso = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** A date in the site's own calendar and language. Submits YYYY-MM-DD under `name`. */
export function DateField({
  name,
  label,
  futureOnly = false,
}: {
  name: string;
  label: ReactNode;
  futureOnly?: boolean;
}) {
  const { t, locale, dir } = useI18n();
  const [date, setDate] = useState<Date>();
  const [open, setOpen] = useState(false);
  const id = useId();
  const tag = locale === "he" ? "he-IL" : "en-GB";

  return (
    <div>
      <span id={id} className="field-label">
        {label}
      </span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-labelledby={`${id} ${id}-value`}
            className="field mt-2 flex cursor-pointer items-center justify-between gap-3 text-start"
          >
            <span id={`${id}-value`} className={date ? "" : "text-muted-foreground"}>
              {date ? (
                date.toLocaleDateString(tag, { day: "numeric", month: "long", year: "numeric" })
              ) : (
                <T k="common.chooseDate" />
              )}
            </span>
            <CalendarDays className="size-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto rounded-xl bg-card p-2">
          <Calendar
            mode="single"
            dir={dir}
            weekStartsOn={0}
            selected={date}
            defaultMonth={date ?? new Date()}
            onSelect={(next) => {
              setDate(next);
              setOpen(false);
            }}
            disabled={futureOnly ? { before: new Date() } : false}
            formatters={{
              formatCaption: (month) =>
                month.toLocaleDateString(tag, { month: "long", year: "numeric" }),
              formatWeekdayName: (day) => day.toLocaleDateString(tag, { weekday: "narrow" }),
            }}
            labels={{
              labelNext: () => t.common.nextMonth,
              labelPrevious: () => t.common.previousMonth,
              labelDayButton: (day) => day.toLocaleDateString(tag, { dateStyle: "full" }),
            }}
            className="[--cell-size:2.75rem]"
          />
        </PopoverContent>
      </Popover>
      <input type="hidden" name={name} value={date ? toIso(date) : ""} />
    </div>
  );
}

/** A small number: type it or step it. */
export function CountField({
  name,
  label,
  text = label,
  max,
}: {
  name: string;
  label: string;
  /** What is shown, when it is more than plain words. */
  text?: ReactNode;
  max: number;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLInputElement>(null);
  const step = (by: number) => {
    const input = ref.current;
    if (!input) return;
    input.value = String(Math.max(1, Math.min(max, (Number(input.value) || 0) + by)));
  };
  const button =
    "flex size-13 shrink-0 cursor-pointer items-center justify-center rounded-full border border-navy hover:bg-navy hover:text-background";
  return (
    <fieldset>
      <legend className="field-label">{text} *</legend>
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          className={button}
          aria-label={t.common.fewer}
          onClick={() => step(-1)}
        >
          <Minus className="size-5" strokeWidth={1.5} />
        </button>
        <input
          ref={ref}
          name={name}
          type="number"
          inputMode="numeric"
          min={1}
          max={max}
          defaultValue={1}
          required
          aria-label={label}
          dir="ltr"
          className="field no-spinner max-w-24 text-center font-serif text-2xl"
        />
        <button type="button" className={button} aria-label={t.common.more} onClick={() => step(1)}>
          <Plus className="size-5" strokeWidth={1.5} />
        </button>
      </div>
    </fieldset>
  );
}
