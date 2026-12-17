import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import type { FormEvent } from "react";
import { useI18n } from "@/i18n";
import { ORDER_KINDS, type OrderKind } from "@/lib/catalog";
import { submitInquiry } from "@/lib/inquiries.functions";
import { CountField, DateField } from "./Fields";
import { FormSent } from "./FormSent";

/** "How many people?" and "12" become "How many people: 12". */
const answer = (label: string, value: string) => `${label.replace("?", "")}: ${value}`;

/**
 * Requests a craft kit or a workshop. It is stored as a custom inquiry: the choice becomes the
 * piece, and the answers that have no column of their own are written out in the details.
 */
export function WorkshopForm({
  order,
  onOrderChange,
}: {
  order: OrderKind | undefined;
  onOrderChange: (order: OrderKind) => void;
}) {
  const { t, locale } = useI18n();
  const w = t.workshops;
  const f = w.form;
  const submit = useServerFn(submitInquiry);
  const mutation = useMutation({ mutationFn: (data: FormData) => submit({ data }) });

  const workshop = order === "workshop";
  const countLabel = workshop || order === "group" ? f.people : f.kits;
  const placeLabel = workshop ? f.placeWorkshop : f.placeKit;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!order) return;
    const form = new FormData(event.currentTarget);
    const value = (key: string) => {
      const entry = form.get(key);
      return typeof entry === "string" ? entry.trim() : "";
    };
    const data = new FormData();
    for (const key of ["name", "email", "phone", "event_date", "website"]) {
      data.set(key, value(key));
    }
    data.set("desired_product", w.orders[order]);
    data.set(
      "design_preferences",
      [
        answer(countLabel, value("count")),
        value("place") && answer(placeLabel, value("place")),
        value("notes"),
      ]
        .filter(Boolean)
        .join("\n"),
    );
    data.set("locale", locale);
    mutation.mutate(data);
  }

  if (mutation.data?.ok) {
    return (
      <FormSent
        title={f.successTitle}
        body={f.successBody}
        again={f.another}
        onAgain={() => mutation.reset()}
      />
    );
  }

  const failed = mutation.isError || mutation.data?.ok === false;
  const contact = t.custom.form;

  return (
    <form onSubmit={onSubmit} className="space-y-10 rounded-3xl bg-background p-5 sm:p-8 md:p-12">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <fieldset>
        <legend className="font-serif text-2xl">{f.what} *</legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {ORDER_KINDS.map((kind) => (
            <label key={kind} className="choice">
              <input
                type="radio"
                name="order"
                value={kind}
                checked={order === kind}
                onChange={() => onOrderChange(kind)}
                required
                className="pointer-events-none absolute inset-0 opacity-0"
              />
              {w.orders[kind]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-2">
        <CountField key={countLabel} name="count" label={countLabel} max={500} />
        <DateField name="event_date" label={workshop ? f.dateWorkshop : f.dateKit} futureOnly />
        <label className="field-label sm:col-span-2">
          {placeLabel}
          <input name="place" maxLength={200} className="field mt-2" />
        </label>
        <label className="field-label">
          {contact.name} *
          <input name="name" required maxLength={120} autoComplete="name" className="field mt-2" />
        </label>
        <label className="field-label">
          {contact.email} *
          <input
            name="email"
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            dir="ltr"
            className="field mt-2"
          />
        </label>
        <label className="field-label sm:col-span-2">
          {contact.phone}
          <input
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            dir="ltr"
            className="field mt-2"
          />
        </label>
        <label className="field-label sm:col-span-2">
          {f.notes}
          <textarea
            name="notes"
            rows={3}
            maxLength={1500}
            placeholder={f.notesHint}
            className="field mt-2 resize-y"
          />
        </label>
      </div>

      {failed && (
        <p role="alert" className="text-sm text-destructive">
          {t.common.error}
        </p>
      )}
      <button
        type="submit"
        className="btn btn-solid w-full sm:w-auto"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? t.common.sending : f.submit}
      </button>
    </form>
  );
}
