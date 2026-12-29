"use client";

import { T } from "@/components/site/T";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ImagePlus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Stamp } from "@/components/site/Drop";
import { FormSent } from "@/components/site/FormSent";
import { SitePiece, type SitePlace } from "@/components/site/PieceDisplay";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { asRow, QuestionList } from "@/components/site/QuestionList";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { DateField } from "@/components/site/Fields";
import { Shoreline } from "@/components/site/Shoreline";
import { useI18n } from "@/i18n";
import { useQuestions } from "@/lib/site-data";
import { FAMILY_PIECES } from "@/lib/catalog";
import { checkAnswers, composeMessage, formValue, openWhatsApp, PHONE_PATTERN } from "@/lib/site";

const GALLERY = [
  { className: "col-span-2 aspect-[5/4]" },
  { className: "col-span-2 aspect-[5/4]" },
  { className: "aspect-[4/5]" },
  { className: "aspect-[4/5]" },
  { className: "col-span-2 aspect-[5/4] md:aspect-auto" },
] as const;

export function CustomPreservationView() {
  const { t, price, customPrices } = useI18n();
  const questions = useQuestions();
  const c = t.custom;

  return (
    <>
      <section className="relative overflow-clip bg-aqua pb-[clamp(2.5rem,5vw,5rem)]">
        <div className="grid lg:min-h-[min(34rem,calc(100svh-13rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:ps-[max(0px,calc((100vw-80rem)/2))]">
          <div className="px-5 pt-6 pb-5 md:px-10 lg:self-center lg:py-14">
            <h1 className="text-[clamp(2.75rem,min(7.4vw,14svh),8rem)] leading-[0.98] text-balance">
              <T k="custom.title" />
            </h1>
            <p className="mt-4 max-w-lg leading-relaxed text-pretty md:text-xl">
              <T k="custom.lead" />
            </p>
            <div className="mt-5 flex gap-3 *:flex-1 sm:*:flex-none max-sm:*:px-4">
              <a href="#inquiry" className="btn btn-solid">
                <T k="custom.cta" />
              </a>
              <WhatsAppButton message={c.waMessage} />
            </div>
            <p className="hero-optional mt-5">
              <T k="home.heroNote" fill={{ min: price(customPrices.min) }} />
            </p>
          </div>
          <div className="px-5 pb-6 md:px-10 lg:py-8">
            <SitePiece
              place="customHero"
              alt={c.heroAlt}
              priority
              className="h-[min(21svh,13rem)] lg:h-full"
            />
          </div>
        </div>
        <Shoreline
          sea="var(--aqua)"
          land="var(--background)"
          className="[--shore:clamp(3rem,5vw,5rem)]"
        />
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
        <Reveal>
          <h2 className="text-4xl md:text-5xl">
            <T k="custom.servicesEyebrow" />
          </h2>
        </Reveal>
        <ul className="mt-8 border-t border-border">
          {c.services.map((_, index) => (
            <li key={index} className="border-b border-border">
              <Reveal className="grid gap-2 py-6 md:grid-cols-2 md:items-baseline md:gap-10">
                <h3 className="text-2xl md:text-3xl">
                  <T k={`custom.services.${index}.title`} />
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  <T k={`custom.services.${index}.body`} />
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Portfolio */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <Reveal className="grid gap-4 md:grid-cols-2 md:gap-10">
            <h2 className="giant">
              <T k="custom.galleryTitle" />
            </h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              <T k="custom.galleryNote" />
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-14">
            {GALLERY.map((image, index) => (
              <Reveal key={index} delay={(index % 3) * 80} className={image.className}>
                <SitePiece
                  place={`gallery${index + 1}` as SitePlace}
                  alt={c.galleryAlts[index] ?? ""}
                  className="size-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
        <Reveal>
          <h2 className="mb-10 text-4xl md:text-5xl">
            <T k="home.processTitle" />
          </h2>
        </Reveal>
        <ProcessSteps />
      </section>

      {/* Starting price */}
      <section className="bg-navy text-background">
        <Reveal className="mx-auto grid max-w-7xl gap-4 px-5 py-12 md:grid-cols-2 md:items-center md:gap-10 md:px-10 md:py-16">
          <h2 className="giant">
            <T k="custom.priceTitle" />{" "}
            <span className="text-gold" dir="ltr">
              {price(customPrices.min)}
            </span>
          </h2>
          <p className="max-w-xl leading-relaxed text-background/85">
            <T
              k="custom.priceBody"
              fill={{ min: price(customPrices.min), max: price(customPrices.max) }}
            />
          </p>
        </Reveal>
      </section>

      {/* Preparing, sending and common questions */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="mb-6 text-3xl text-balance md:text-4xl">
            <T k="custom.prepareTitle" />
          </h2>
          <QuestionList
            items={c.prepare.map((_, index) => ({
              q: <T k={`custom.prepare.${index}.title`} />,
              a: <T k={`custom.prepare.${index}.body`} />,
            }))}
          />
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-6 text-3xl md:text-4xl">
            <T k="custom.questionsTitle" />
          </h2>
          <QuestionList items={questions.slice(2, 5).map(asRow)} />
          <Link
            href="/faq"
            className="mt-6 inline-block underline underline-offset-4 hover:text-gold-deep"
          >
            <T k="custom.allQuestions" />
          </Link>
        </Reveal>
      </section>

      {/* Inquiry */}
      <section
        id="inquiry"
        data-flush="sand"
        className="scroll-mt-16 border-t border-border bg-stone"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl text-balance md:text-5xl">
              <T k="custom.formTitle" />
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed">
              <T k="custom.formIntro" />
            </p>
            <div className="mt-8 hidden lg:block">
              <h3 className="text-2xl">
                <T k="custom.waTitle" />
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                <T k="custom.waBody" />
              </p>
              <WhatsAppButton message={c.waMessage} className="mt-6" />
              <Stamp className="mt-16 size-44 -rotate-12 text-gold-deep" />
            </div>
          </Reveal>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}

function InquiryForm() {
  const { t } = useI18n();
  const f = t.custom.form;
  const wanted = useSearchParams().get("piece");
  const piece = FAMILY_PIECES.find((item) => item === wanted);
  const chosen = piece && t.family.items[piece].title;
  // "Something else" stays last.
  const products = f.products.map((value, index) => ({
    value,
    text: <T k={`custom.form.products.${index}`} />,
  }));
  const options = [
    ...products.slice(0, -1),
    ...FAMILY_PIECES.map((item) => ({
      value: t.family.items[item].title,
      text: <T k={`family.items.${item}.title`} />,
    })),
    ...products.slice(-1),
  ];
  const [sent, setSent] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checkAnswers(event.currentTarget)) return;
    const form = new FormData(event.currentTarget);
    const value = (key: string) => formValue(form, key);
    if (value("website")) return;
    const message = composeMessage(t.nav.custom, [
      [f.name, value("name")],
      [f.email, value("email")],
      [f.phone, value("phone")],
      [f.eventDate, value("event_date")],
      [f.product, value("desired_product")],
      [f.materials, value("materials")],
      [f.design, value("design_preferences")],
      [f.budget, value("budget")],
    ]);
    setSent(openWhatsApp(message, "custom"));
  }

  if (sent) {
    return (
      <FormSent
        title={<T k="custom.form.successTitle" />}
        body={<T k="custom.form.successBody" />}
        again={<T k="custom.form.another" />}
        href={sent}
        onAgain={() => setSent(null)}
      />
    );
  }

  const legend = "font-serif text-2xl";
  const label = "field-label";

  return (
    <form onSubmit={onSubmit} className="space-y-12 rounded-3xl bg-background p-5 sm:p-8 md:p-12">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <fieldset className="space-y-7">
        <legend className={legend}>
          <span className="me-3 text-gold-deep">1</span>
          <T k="custom.form.stepContact" />
        </legend>
        <div className="grid gap-7 sm:grid-cols-2">
          <label className={label}>
            <T k="custom.form.name" /> *
            <input
              name="name"
              required
              maxLength={120}
              autoComplete="name"
              className="field mt-2"
            />
          </label>
          <label className={label}>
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
          <label className={label}>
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
          <DateField name="event_date" label={<T k="custom.form.eventDate" />} />
        </div>
      </fieldset>

      <fieldset className="space-y-7">
        <legend className={legend}>
          <span className="me-3 text-gold-deep">2</span>
          <T k="custom.form.stepPiece" />
        </legend>
        <fieldset>
          <legend className={label}>
            <T k="custom.form.product" /> *
          </legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {options.map(({ value: option, text }, index) => (
              <label key={index} className="choice">
                <input
                  type="radio"
                  name="desired_product"
                  value={option}
                  defaultChecked={option === chosen}
                  required
                  className="pointer-events-none absolute inset-0 opacity-0"
                />
                <bdi>{text}</bdi>
              </label>
            ))}
          </div>
        </fieldset>
        <label className={label}>
          <T k="custom.form.materials" />
          <textarea
            name="materials"
            rows={2}
            maxLength={1500}
            placeholder={f.materialsHint}
            className="field mt-2 resize-y text-foreground"
          />
        </label>
      </fieldset>

      <fieldset className="space-y-7">
        <legend className={legend}>
          <span className="me-3 text-gold-deep">3</span>
          <T k="custom.form.stepDetails" />
        </legend>
        <label className={label}>
          <T k="custom.form.design" />
          <textarea
            name="design_preferences"
            rows={3}
            maxLength={2000}
            placeholder={f.designHint}
            className="field mt-2 resize-y text-foreground"
          />
        </label>
        <fieldset>
          <legend className={label}>
            <T k="custom.form.budget" />
          </legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {f.budgets.map((option, index) => (
              <label key={index} className="choice">
                <input
                  type="radio"
                  name="budget"
                  value={option}
                  className="pointer-events-none absolute inset-0 opacity-0"
                />
                <bdi>
                  <T k={`custom.form.budgets.${index}`} />
                </bdi>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex items-start gap-3 text-muted-foreground">
          <ImagePlus className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <p>
            <span className="text-foreground">
              <T k="custom.form.images" />.
            </span>{" "}
            <T k="custom.form.imagesHint" />
          </p>
        </div>
      </fieldset>

      <button type="submit" className="btn btn-solid w-full sm:w-auto">
        <T k="custom.form.submit" />
      </button>
    </form>
  );
}
