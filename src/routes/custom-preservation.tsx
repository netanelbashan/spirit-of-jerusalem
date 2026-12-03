import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useRef, useState, type FormEvent } from "react";
import bouquet from "@/assets/bridal-bouquet.jpg.asset.json";
import glass from "@/assets/chuppah-glass.jpg.asset.json";
import hero from "@/assets/hero-botanical-resin.jpg.asset.json";
import botanicals from "@/assets/pressed-botanicals.jpg.asset.json";
import hands from "@/assets/studio-hands.jpg.asset.json";
import { Sprig } from "@/components/site/Botanical";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { submitInquiry } from "@/lib/inquiries.functions";
import { MAX_REFERENCE_IMAGE_BYTES, MAX_REFERENCE_IMAGES, REFERENCE_IMAGE_TYPES } from "@/lib/shop.schemas";

export const Route = createFileRoute("/custom-preservation")({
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
  { src: glass.url, className: "aspect-[4/5]" },
  { src: hero.url, className: "aspect-[4/5] md:mt-16" },
  { src: bouquet.url, className: "aspect-[4/5]" },
  { src: botanicals.url, className: "aspect-[3/2] md:col-span-2" },
  { src: hands.url, className: "aspect-[3/2] md:aspect-auto" },
];

function CustomPreservation() {
  const { t, price } = useI18n();
  const c = t.custom;

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#inquiry" className="btn btn-solid">
            {c.cta}
          </a>
          <WhatsAppButton message={c.waMessage} />
        </div>
      </PageHero>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <p className="eyebrow">{c.servicesEyebrow}</p>
        </Reveal>
        <ul className="mt-10 border-t border-border">
          {c.services.map((service, index) => (
            <li key={service.title} className="border-b border-border">
              <Reveal delay={index * 80} className="grid gap-3 py-8 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.1fr)] md:items-baseline md:gap-8">
                <span className="font-serif text-gold-deep">0{index + 1}</span>
                <h2 className="text-3xl md:text-4xl">{service.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{service.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Starting price */}
      <section className="bg-navy text-background">
        <Reveal className="mx-auto max-w-4xl px-5 py-20 text-center md:px-10 md:py-24">
          <p className="text-[0.72rem] tracking-[0.26em] text-gold uppercase">{c.priceEyebrow}</p>
          <h2 className="mt-5 text-4xl md:text-6xl">
            {c.priceTitle} <span className="text-gold italic" dir="ltr">{price(450)}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-background/70">
            {c.priceBody.replace("{min}", price(450)).replace("{max}", price(1200))}
          </p>
        </Reveal>
      </section>

      {/* Portfolio */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="eyebrow">{c.galleryEyebrow}</p>
          <h2 className="mt-4 text-4xl md:text-6xl">{c.galleryTitle}</h2>
          <p className="mt-5 max-w-xl border-s border-dashed border-gold-deep/60 ps-4 text-sm text-muted-foreground">
            {c.galleryNote}
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3 md:gap-7">
          {GALLERY.map((image, index) => (
            <Reveal key={image.src} variant="img" delay={(index % 3) * 140} className={image.className}>
              <img src={image.src} alt="" loading="lazy" className="size-full object-cover" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Preparing & sending */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-28">
          <Reveal>
            <p className="eyebrow">{c.prepareEyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-4xl md:text-5xl">{c.prepareTitle}</h2>
          </Reveal>
          <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {c.prepare.map((item, index) => (
              <Reveal key={item.title} delay={index * 120}>
                <p className="font-serif text-gold-deep">0{index + 1}</p>
                <h3 className="mt-2 text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">{c.formEyebrow}</p>
            <h2 className="mt-4 text-4xl md:text-6xl">{c.formTitle}</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">{c.formIntro}</p>
            <div className="mt-12 bg-turquoise-soft/45 p-8">
              <h3 className="text-2xl">{c.waTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.waBody}</p>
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
  const formRef = useRef<HTMLFormElement>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const submit = useServerFn(submitInquiry);
  const mutation = useMutation({ mutationFn: (data: FormData) => submit({ data }) });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const files = data.getAll("images").filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (files.length > MAX_REFERENCE_IMAGES) return setFileError(f.tooManyFiles);
    if (files.some((file) => file.size > MAX_REFERENCE_IMAGE_BYTES)) return setFileError(f.fileTooLarge);
    if (files.some((file) => !REFERENCE_IMAGE_TYPES.includes(file.type))) return setFileError(f.fileType);
    setFileError(null);
    data.delete("images");
    for (const file of files) data.append("images", file);
    data.set("locale", locale);
    mutation.mutate(data);
  }

  if (mutation.data?.ok) {
    return (
      <div role="status" className="flex flex-col items-start justify-center border border-border bg-card p-10 md:p-14">
        <Sprig />
        <h3 className="mt-6 text-4xl">{f.successTitle}</h3>
        <p className="mt-4 text-muted-foreground">{f.successBody}</p>
        <button type="button" className="btn btn-line mt-8" onClick={() => mutation.reset()}>
          {f.another}
        </button>
      </div>
    );
  }

  const failed = mutation.isError || mutation.data?.ok === false;
  const legend = "font-serif text-2xl";
  const label = "block text-xs tracking-[0.14em] text-muted-foreground uppercase";

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-14" noValidate={false}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <fieldset className="space-y-7">
        <legend className={legend}>
          <span className="me-3 text-gold-deep">1</span>
          {f.stepContact}
        </legend>
        <div className="grid gap-7 sm:grid-cols-2">
          <label className={label}>
            {f.name} *
            <input name="name" required maxLength={120} autoComplete="name" className="field mt-1 text-foreground normal-case tracking-normal" />
          </label>
          <label className={label}>
            {f.email} *
            <input name="email" type="email" required maxLength={255} autoComplete="email" dir="ltr" className="field mt-1 text-foreground normal-case tracking-normal" />
          </label>
          <label className={label}>
            {f.phone}
            <input name="phone" type="tel" maxLength={40} autoComplete="tel" dir="ltr" className="field mt-1 text-foreground normal-case tracking-normal" />
          </label>
          <label className={label}>
            {f.eventDate}
            <input name="event_date" type="date" className="field mt-1 text-foreground normal-case tracking-normal" />
          </label>
        </div>
      </fieldset>

      <fieldset className="space-y-7">
        <legend className={legend}>
          <span className="me-3 text-gold-deep">2</span>
          {f.stepPiece}
        </legend>
        <label className={label}>
          {f.product} *
          <select name="desired_product" required defaultValue="" className="field mt-1 cursor-pointer text-foreground normal-case tracking-normal">
            <option value="" disabled>
              {f.productChoose}
            </option>
            {f.products.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          {f.materials}
          <textarea name="materials" rows={2} maxLength={1500} placeholder={f.materialsHint} className="field mt-1 resize-y text-foreground normal-case tracking-normal" />
        </label>
      </fieldset>

      <fieldset className="space-y-7">
        <legend className={legend}>
          <span className="me-3 text-gold-deep">3</span>
          {f.stepDetails}
        </legend>
        <label className={label}>
          {f.design}
          <textarea name="design_preferences" rows={3} maxLength={2000} placeholder={f.designHint} className="field mt-1 resize-y text-foreground normal-case tracking-normal" />
        </label>
        <label className={label}>
          {f.budget}
          <select name="budget" defaultValue="" className="field mt-1 cursor-pointer text-foreground normal-case tracking-normal">
            <option value="">{f.budgetChoose}</option>
            {f.budgets.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          {f.images}
          <input
            name="images"
            type="file"
            multiple
            accept={REFERENCE_IMAGE_TYPES.join(",")}
            onChange={() => setFileError(null)}
            className="mt-3 block w-full text-sm text-foreground normal-case tracking-normal file:me-4 file:cursor-pointer file:border file:border-navy file:bg-transparent file:px-4 file:py-2 file:text-xs file:tracking-[0.14em] file:text-navy file:uppercase"
          />
          <span className="mt-2 block text-xs normal-case tracking-normal">{f.imagesHint}</span>
        </label>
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
      <button type="submit" className="btn btn-solid" disabled={mutation.isPending}>
        {mutation.isPending ? t.common.sending : f.submit}
      </button>
    </form>
  );
}
