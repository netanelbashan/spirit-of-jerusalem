"use client";

import { T } from "@/components/site/T";
import { useState, type FormEvent } from "react";
import { Sprig } from "@/components/site/Botanical";
import { focusOnArrival } from "@/components/site/FormSent";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import {
  checkAnswers,
  composeMessage,
  formValue,
  openWhatsApp,
  WHATSAPP_DISPLAY,
} from "@/lib/site";

export function ContactView() {
  const { t } = useI18n();
  const c = t.contact;
  const [sent, setSent] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkAnswers(event.currentTarget)) return;
    const form = new FormData(event.currentTarget);
    const value = (key: string) => formValue(form, key);
    if (value("website")) return;
    const message = composeMessage(value("subject") || t.nav.contact, [
      [c.name, value("name")],
      [c.email, value("email")],
      [c.message, value("message")],
    ]);
    setSent(openWhatsApp(message, "contact"));
  }

  const label = "field-label";
  const input = "field mt-2";

  return (
    <>
      <PageHero title={<T k="contact.title" />} lead={<T k="contact.lead" />} pendants="contact" />
      <section className="mx-auto mt-14 grid max-w-7xl gap-14 px-5 md:mt-20 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal className="h-fit rounded-3xl bg-turquoise-soft/45 p-6 md:p-10">
          <h2 className="text-4xl">
            <T k="contact.waTitle" />
          </h2>
          <p className="mt-3 text-muted-foreground">
            <T k="contact.waBody" />
          </p>
          <p className="mt-6 font-serif text-3xl">
            <span dir="ltr">{WHATSAPP_DISPLAY}</span>
          </p>
          <WhatsAppButton message={t.common.whatsappGreeting} className="mt-8" />
        </Reveal>

        {sent ? (
          <div role="status" className="border border-border bg-card p-10 md:p-14">
            <Sprig />
            <h2 ref={focusOnArrival} tabIndex={-1} className="mt-6 text-4xl outline-none">
              <T k="contact.successTitle" />
            </h2>
            <p className="mt-4 text-muted-foreground">
              <T k="contact.successBody" />
            </p>
            <a
              href={sent}
              data-resend
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid mt-8"
            >
              <T k="common.openWhatsApp" />
            </a>
          </div>
        ) : (
          <Reveal delay={120}>
            <h2 className="text-4xl">
              <T k="contact.formTitle" />
            </h2>
            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={label}>
                  <T k="contact.name" /> *
                  <input
                    name="name"
                    required
                    maxLength={120}
                    autoComplete="name"
                    className={input}
                  />
                </label>
                <label className={label}>
                  <T k="contact.email" /> *
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    autoComplete="email"
                    dir="ltr"
                    className={input}
                  />
                </label>
              </div>
              <label className={label}>
                <T k="contact.subject" />
                <input name="subject" maxLength={200} className={input} />
              </label>
              <label className={label}>
                <T k="contact.message" /> *
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={3000}
                  className={`${input} resize-y`}
                />
              </label>
              <button type="submit" className="btn btn-solid">
                <T k="contact.submit" />
              </button>
            </form>
          </Reveal>
        )}
      </section>
    </>
  );
}
