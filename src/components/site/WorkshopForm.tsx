"use client";

import { T } from "@/components/site/T";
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
  const counted =
    workshop || order === "group" ? <T k="workshops.form.people" /> : <T k="workshops.form.kits" />;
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
        title={<T k="workshops.form.successTitle" />}
        body={<T k="workshops.form.successBody" />}
        again={<T k="workshops.form.another" />}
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
        <legend className="font-serif text-2xl">
          <T k="workshops.form.what" /> *
        </legend>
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
              <T k={`workshops.orders.${kind}`} />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-2">
        <CountField key={countLabel} name="count" label={countLabel} text={counted} max={500} />
        <DateField
          name="event_date"
          label={
            workshop ? <T k="workshops.form.dateWorkshop" /> : <T k="workshops.form.dateKit" />
          }
          futureOnly
        />
        <label className="field-label sm:col-span-2">
          {workshop ? <T k="workshops.form.placeWorkshop" /> : <T k="workshops.form.placeKit" />}
          <input name="place" maxLength={200} className="field mt-2" />
        </label>
        <label className="field-label">
          <T k="custom.form.name" /> *
          <input name="name" required maxLength={120} autoComplete="name" className="field mt-2" />
        </label>
        <label className="field-label">
          <T k="custom.form.email" /> *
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
          <T k="custom.form.phone" />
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
          <T k="workshops.form.notes" />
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
        <T k="workshops.form.submit" />
      </button>
    </form>
  );
}
