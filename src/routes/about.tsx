import { createFileRoute, Link } from "@tanstack/react-router";
import collection from "@/assets/jewelry-collection.jpg.asset.json";
import moulds from "@/assets/studio-moulds.jpg.asset.json";
import shells from "@/assets/studio-shells.jpg.asset.json";
import { PageHero, PlaceholderTag } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: en.about.metaTitle },
      { name: "description", content: en.about.metaDescription },
      { property: "og:title", content: en.about.metaTitle },
      { property: "og:description", content: en.about.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useI18n();
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} />
      <section className="mx-auto grid max-w-6xl gap-14 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
        <Reveal variant="img" className="aspect-[4/5]">
          <img src={collection.url} alt={t.categories.jewelry.name} width={1599} height={1600} fetchPriority="high" className="size-full object-cover" />
        </Reveal>
        <Reveal className="self-center">
          {a.body.map((paragraph) => (
            <p key={paragraph} className="mb-6 font-serif text-2xl leading-relaxed text-foreground/85 md:text-3xl">
              {paragraph}
            </p>
          ))}
          <p className="mt-10 font-serif text-3xl text-gold-deep italic">Souvenir · Forever · Love</p>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-3xl px-5 md:px-10">
        <Reveal className="border border-dashed border-gold-deep/60 p-10 text-center md:p-14">
          <PlaceholderTag>{t.common.placeholder}</PlaceholderTag>
          <h2 className="mt-5 text-4xl">{a.storyTitle}</h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground">{a.storyPlaceholder}</p>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5 md:px-10">
        <Reveal>
          <p className="eyebrow">{a.photosTitle}</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-5 items-end gap-4 md:gap-7">
          <Reveal variant="img" className="col-span-3 aspect-[8/5]">
            <img src={moulds.url} alt={a.photosTitle} loading="lazy" width={1600} height={1000} className="size-full object-cover" />
          </Reveal>
          <Reveal variant="img" delay={180} className="col-span-2 aspect-[3/4]">
            <img src={shells.url} alt={a.photosTitle} loading="lazy" width={1200} height={1600} className="size-full object-cover" />
          </Reveal>
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <Link to="/custom-preservation" className="btn btn-solid">
            {t.home.ctaCustom}
          </Link>
          <Link to="/shop" className="btn btn-line">
            {t.home.ctaShop}
          </Link>
        </div>
      </section>
    </>
  );
}
