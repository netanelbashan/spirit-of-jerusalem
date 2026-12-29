"use client";

import { useState, type FormEvent } from "react";
import { useI18n } from "@/i18n";
import { ORDER_KINDS, type OrderKind } from "@/lib/catalog";
import { checkAnswers, composeMessage, formValue, openWhatsApp, PHONE_PATTERN } from "@/lib/site";
import { CountField, DateField } from "./Fields";
import { FormSent } from "./FormSent";

/** Requests a craft kit or a workshop, as a WhatsApp message with every answer on its own line. */
export function WorkshopForm({
  order,
  onOrderChange,
}: {
  order: OrderKind | undefined;
  onOrderChange: (order: OrderKind) => void;
}) {
  const { t } = useI18n();
  const w = t.workshops;
  const f = w.form;
  const [sent, setSent] = useState<string | null>(null);

  const workshop = order === "workshop";
  const countLabel = workshop || order === "group" ? f.people : f.kits;
  const placeLabel = workshop ? f.placeWorkshop : f.placeKit;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkAnswers(event.currentTarget)) return;
    if (!order) return;
    const form = new FormData(event.currentTarget);
    const value = (key: string) => formValue(form, key);
    if (value("website")) return;
    const message = composeMessage(w.formTitle, [
      [f.what, w.orders[order]],
      [countLabel, value("count")],
      [workshop ? f.dateWorkshop : f.dateKit, value("event_date")],
      [placeLabel, value("place")],
      [contact.name, value("name")],
      [contact.email, value("email")],
      [contact.phone, value("phone")],
      [f.notes, value("notes")],
    ]);
    setSent(openWhatsApp(message, "workshop"));
  }

  const contact = t.custom.form;

  if (sent) {
    return (
      <FormSent
        title={f.successTitle}
        body={f.successBody}
        again={f.another}
        href={sent}
        onAgain={() => setSent(null)}
      />
    );
  }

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
            pattern={PHONE_PATTERN}
            title={t.common.phoneHint}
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

      <button type="submit" className="btn btn-solid w-full sm:w-auto">
        {f.submit}
      </button>
    </form>
  );
}
