import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ImagePlus } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  botanicalDrop,
  botanicalTeardrop,
  bowl,
  plaquePhoto,
  plaqueSatin,
  plaqueWood,
} from "@/lib/images";
import { Sprig } from "@/components/site/Botanical";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { QuestionList } from "@/components/site/QuestionList";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { FAMILY_PIECES, type FamilyPiece } from "@/lib/catalog";
import { en } from "@/i18n/en";
import { submitInquiry } from "@/lib/inquiries.functions";
import {
  MAX_REFERENCE_IMAGE_BYTES,
  MAX_REFERENCE_IMAGES,
  REFERENCE_IMAGE_TYPES,
} from "@/lib/shop.schemas";

export const Route = createFileRoute("/custom-preservation")({
  validateSearch: (search: Record<string, unknown>): { piece?: FamilyPiece } => {
    const piece = FAMILY_PIECES.find((item) => item === search["piece"]);
    return piece ? { piece } : {};
  },
  head: () => ({
    meta: [
      { title: en.custom.metaTitle },
      { name: "description", content: en.custom.metaDescription },
      { property: "og:title", content: en.custom.metaTitle },
      { property: "og:description", content: en.custom.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CustomPreservation,
});

const GALLERY = [
  { src: plaqueSatin.url, className: "col-span-2 aspect-[5/4]" },
  { src: plaquePhoto.url, className: "col-span-2 aspect-[5/4]" },
  { src: botanicalTeardrop.url, className: "aspect-[4/5] md:aspect-auto" },
  { src: botanicalDrop.url, className: "aspect-[4/5] md:aspect-auto" },
  { src: bowl.url, className: "col-span-2 aspect-[16/9] md:aspect-auto" },
];

function CustomPreservation() {
  const { t, price } = useI18n();
  const c = t.custom;

  return (
    <>
      <section className="overflow-clip bg-stone">
        <div className="grid lg:min-h-[34rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:ps-[max(0px,calc((100vw-80rem)/2))]">
          <div className="px-5 pt-9 pb-8 md:px-10 lg:self-center lg:py-14">
            <h1 className="text-[clamp(2.5rem,4.6vw,4.5rem)] leading-[1.05] text-balance">
              {c.title}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty md:text-xl">{c.lead}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#inquiry" className="btn btn-solid">
                {c.cta}
              </a>
              <WhatsAppButton message={c.waMessage} />
            </div>
            <p className="mt-5 text-foreground/75">
              {t.home.heroNote.replace("{min}", price(450))}
            </p>
          </div>
          <img
            src={plaqueWood.url}
            alt={c.galleryAlts[0]}
            width={1600}
            height={1200}
            fetchPriority="high"
            className="aspect-[4/3] size-full object-cover lg:aspect-auto"
          />
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
        <Reveal>
          <h2 className="text-4xl md:text-5xl">{c.servicesEyebrow}</h2>
        </Reveal>
        <ul className="mt-8 border-t border-border">
          {c.services.map((service) => (
            <li key={service.title} className="border-b border-border">
              <Reveal className="grid gap-2 py-6 md:grid-cols-2 md:items-baseline md:gap-10">
                <h3 className="text-2xl md:text-3xl">{service.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{service.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Portfolio */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <Reveal className="grid gap-4 md:grid-cols-2 md:gap-10">
            <h2 className="text-4xl md:text-5xl">{c.galleryTitle}</h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">{c.galleryNote}</p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {GALLERY.map((image, index) => (
              <Reveal
                key={image.src}
                variant="img"
                delay={(index % 3) * 80}
                className={image.className}
              >
                <img
                  src={image.src}
                  alt={c.galleryAlts[index] ?? ""}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
        <Reveal>
          <h2 className="mb-10 text-4xl md:text-5xl">{t.home.processTitle}</h2>
        </Reveal>
        <ProcessSteps />
      </section>

      {/* Starting price */}
      <section className="bg-navy text-background">
        <Reveal className="mx-auto grid max-w-7xl gap-4 px-5 py-12 md:grid-cols-2 md:items-center md:gap-10 md:px-10 md:py-16">
          <h2 className="text-4xl md:text-5xl">
            {c.priceTitle}{" "}
            <span className="text-gold" dir="ltr">
              {price(450)}
            </span>
          </h2>
          <p className="max-w-xl leading-relaxed text-background/85">
            {c.priceBody.replace("{min}", price(450)).replace("{max}", price(1200))}
          </p>
        </Reveal>
      </section>

      {/* Preparing, sending and common questions */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="mb-6 text-3xl text-balance md:text-4xl">{c.prepareTitle}</h2>
          <QuestionList items={c.prepare.map((item) => ({ q: item.title, a: item.body }))} />
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mb-6 text-3xl md:text-4xl">{c.questionsTitle}</h2>
          <QuestionList items={t.faq.items.slice(2)} />
          <Link
            to="/faq"
            className="mt-6 inline-block underline underline-offset-4 hover:text-gold-deep"
          >
            {c.allQuestions}
          </Link>
        </Reveal>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="scroll-mt-16 border-t border-border bg-stone">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <h2 className="text-4xl text-balance md:text-5xl">{c.formTitle}</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">{c.formIntro}</p>
            <div className="mt-8 hidden lg:block">
              <h3 className="text-2xl">{c.waTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{c.waBody}</p>
              <WhatsAppButton message={c.waMessage} className="mt-6" />
            </div>
          </Reveal>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}

function InquiryForm() {
  const { t, locale } = useI18n();
  const f = t.custom.form;
  const { piece } = Route.useSearch();
  const chosen = piece && t.family.items[piece].title;
  // "Something else" stays last.
  const options = [
    ...f.products.slice(0, -1),
    ...FAMILY_PIECES.map((item) => t.family.items[item].title),
    ...f.products.slice(-1),
  ];
  const [fileError, setFileError] = useState<string | null>(null);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const submit = useServerFn(submitInquiry);
  const mutation = useMutation({ mutationFn: (data: FormData) => submit({ data }) });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const files = data
      .getAll("images")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (files.length > MAX_REFERENCE_IMAGES) return setFileError(f.tooManyFiles);
    if (files.some((file) => file.size > MAX_REFERENCE_IMAGE_BYTES))
      return setFileError(f.fileTooLarge);
    if (files.some((file) => !REFERENCE_IMAGE_TYPES.includes(file.type)))
      return setFileError(f.fileType);
    setFileError(null);
    data.delete("images");
    for (const file of files) data.append("images", file);
    data.set("locale", locale);
    mutation.mutate(data);
  }

  if (mutation.data?.ok) {
    return (
      <div
        role="status"
        ref={(node) => node?.scrollIntoView({ block: "center" })}
        className="rounded-3xl flex flex-col items-start justify-center border border-border bg-card p-10 md:p-14"
      >
        <Sprig />
        <h3 className="mt-6 text-4xl">{f.successTitle}</h3>
        <p className="mt-4 text-muted-foreground">{f.successBody}</p>
        <button
          type="button"
          className="btn btn-line mt-8"
          onClick={() => {
            setFileNames([]);
            mutation.reset();
          }}
        >
          {f.another}
        </button>
      </div>
    );
  }

  const failed = mutation.isError || mutation.data?.ok === false;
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
          {f.stepContact}
        </legend>
        <div className="grid gap-7 sm:grid-cols-2">
          <label className={label}>
            {f.name} *
            <input
              name="name"
              required
              maxLength={120}
              autoComplete="name"
              className="field mt-2"
            />
          </label>
          <label className={label}>
            {f.email} *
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
            {f.phone}
            <input
              name="phone"
              type="tel"
              maxLength={40}
              autoComplete="tel"
              dir="ltr"
              className="field mt-2"
            />
          </label>
          <label className={label}>
            {f.eventDate}
            <input name="event_date" type="date" className="field mt-2" />
          </label>
        </div>
      </fieldset>

      <fieldset className="space-y-7">
        <legend className={legend}>
          <span className="me-3 text-gold-deep">2</span>
          {f.stepPiece}
        </legend>
        <fieldset>
          <legend className={label}>{f.product} *</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {options.map((option) => (
              <label key={option} className="choice">
                <input
                  type="radio"
                  name="desired_product"
                  value={option}
                  defaultChecked={option === chosen}
                  required
                  className="pointer-events-none absolute inset-0 opacity-0"
                />
                <bdi>{option}</bdi>
              </label>
            ))}
          </div>
        </fieldset>
        <label className={label}>
          {f.materials}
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
          {f.stepDetails}
        </legend>
        <label className={label}>
          {f.design}
          <textarea
            name="design_preferences"
            rows={3}
            maxLength={2000}
            placeholder={f.designHint}
            className="field mt-2 resize-y text-foreground"
          />
        </label>
        <fieldset>
          <legend className={label}>{f.budget}</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {f.budgets.map((option) => (
              <label key={option} className="choice">
                <input
                  type="radio"
                  name="budget"
                  value={option}
                  className="pointer-events-none absolute inset-0 opacity-0"
                />
                <bdi>{option}</bdi>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <p className={label}>{f.images}</p>
          <label className="btn btn-line mt-3 bg-card has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-navy">
            <ImagePlus className="size-5" strokeWidth={1.5} aria-hidden="true" />
            {f.imagesChoose}
            <input
              name="images"
              type="file"
              multiple
              accept={REFERENCE_IMAGE_TYPES.join(",")}
              onChange={(event) => {
                setFileError(null);
                setFileNames([...(event.currentTarget.files ?? [])].map((file) => file.name));
              }}
              className="sr-only"
            />
          </label>
          <p className="mt-2 text-muted-foreground" aria-live="polite">
            {fileNames.length > 0 ? <bdi>{fileNames.join(", ")}</bdi> : f.imagesHint}
          </p>
        </div>
        {fileError && (
          <p role="alert" className="text-sm text-destructive">
            {fileError}
          </p>
        )}
      </fieldset>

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
