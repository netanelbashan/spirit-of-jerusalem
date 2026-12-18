import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Sprig } from "@/components/site/Botanical";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { composeMessage, formValue, openWhatsApp, WHATSAPP_DISPLAY } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: en.contact.metaTitle },
      { name: "description", content: en.contact.metaDescription },
      { property: "og:title", content: en.contact.metaTitle },
      { property: "og:description", content: en.contact.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [sent, setSent] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => formValue(form, key);
    if (value("website")) return;
    const message = composeMessage(value("subject") || t.nav.contact, [
      [c.name, value("name")],
      [c.email, value("email")],
      [c.message, value("message")],
    ]);
    setSent(openWhatsApp(message));
  }

  const label = "field-label";
  const input = "field mt-2";

  return (
    <>
      <PageHero title={c.title} lead={c.lead} pendants="contact" />
      <section className="mx-auto mt-14 grid max-w-7xl gap-14 px-5 md:mt-20 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal className="h-fit rounded-3xl bg-turquoise-soft/45 p-6 md:p-10">
          <h2 className="text-4xl">{c.waTitle}</h2>
          <p className="mt-3 text-muted-foreground">{c.waBody}</p>
          <p className="mt-6 font-serif text-3xl">
            <span dir="ltr">{WHATSAPP_DISPLAY}</span>
          </p>
          <WhatsAppButton message={t.common.whatsappGreeting} className="mt-8" />
        </Reveal>

        {sent ? (
          <div role="status" className="border border-border bg-card p-10 md:p-14">
            <Sprig />
            <h2 className="mt-6 text-4xl">{c.successTitle}</h2>
            <p className="mt-4 text-muted-foreground">{c.successBody}</p>
            <a href={sent} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-8">
              {t.common.openWhatsApp}
            </a>
          </div>
        ) : (
          <Reveal delay={120}>
            <h2 className="text-4xl">{c.formTitle}</h2>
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
                  {c.name} *
                  <input
                    name="name"
                    required
                    maxLength={120}
                    autoComplete="name"
                    className={input}
                  />
                </label>
                <label className={label}>
                  {c.email} *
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
                {c.subject}
                <input name="subject" maxLength={200} className={input} />
              </label>
              <label className={label}>
                {c.message} *
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={3000}
                  className={`${input} resize-y`}
                />
              </label>
              <button type="submit" className="btn btn-solid">
                {c.submit}
              </button>
            </form>
          </Reveal>
        )}
      </section>
    </>
  );
}
