import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { Lookbook } from "@/components/site/Lookbook";
import { Reveal } from "@/components/site/Reveal";
import { useI18n } from "@/i18n";
import { en } from "@/i18n/en";
import { CATEGORIES, isCategory } from "@/lib/catalog";
import { productsQuery } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop/")({
  validateSearch: (search: Record<string, unknown>): { category?: string; q?: string } => {
    const category = search["category"];
    const q = search["q"];
    return {
      ...(typeof category === "string" && isCategory(category) ? { category } : {}),
      ...(typeof q === "string" && q.trim() !== "" ? { q: q.slice(0, 80) } : {}),
    };
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  head: () => ({
    meta: [
      { title: en.shop.metaTitle },
      { name: "description", content: en.shop.metaDescription },
      { property: "og:title", content: en.shop.metaTitle },
      { property: "og:description", content: en.shop.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p className="px-5 py-32 text-center text-muted-foreground">{error instanceof Error ? error.message : "Something went wrong."}</p>
  ),
  notFoundComponent: () => <p className="px-5 py-32 text-center">Not found</p>,
});

function Shop() {
  const { t, currency } = useI18n();
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: products } = useSuspenseQuery(productsQuery);

  const term = (q ?? "").trim().toLowerCase();
  const visible = products.filter((product) => {
    if (category && product.category !== category) return false;
    if (!term) return true;
    return [product.name_en, product.name_he, product.description_en, product.description_he, product.materials_en, product.materials_he]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });

  const chip = (active: boolean) =>
    cn(
      "min-h-11 cursor-pointer rounded-full border px-5 text-base transition-colors duration-200",
      active ? "border-navy bg-navy text-background" : "border-border hover:border-navy",
    );

  return (
    <>
      <PageHero eyebrow={t.shop.eyebrow} title={t.shop.title} lead={t.shop.lead} />
      <section className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col gap-6 border-y border-border py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.home.collectionsEyebrow}>
            <button
              type="button"
              aria-pressed={!category}
              className={chip(!category)}
              onClick={() => void navigate({ to: ".", search: (prev) => ({ ...(prev.q ? { q: prev.q } : {}) }) })}
            >
              {t.categories.all}
            </button>
            {CATEGORIES.filter((item) => item === category || products.some((product) => product.category === item)).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                className={chip(category === item)}
                onClick={() => void navigate({ to: ".", search: (prev) => ({ ...prev, category: item }) })}
              >
                {t.categories[item].name}
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:w-72">
            <span className="sr-only">{t.shop.search}</span>
            <Search className="pointer-events-none absolute start-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.4} />
            <input
              type="search"
              value={q ?? ""}
              placeholder={t.shop.search}
              className="field ps-7"
              onChange={(event) => {
                const value = event.target.value;
                void navigate({
                  to: ".",
                  replace: true,
                  search: (prev) => ({ ...(prev.category ? { category: prev.category } : {}), ...(value ? { q: value } : {}) }),
                });
              }}
            />
          </label>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          {t.shop.count.replace("{n}", String(visible.length))}
        </p>

        {visible.length === 0 ? (
          <div className="py-20 text-center">
            <p className="mx-auto max-w-md font-serif text-2xl">{term ? t.shop.noMatch : t.shop.empty}</p>
            <button type="button" className="btn btn-line mt-7" onClick={() => void navigate({ to: ".", search: {} })}>
              {t.categories.all}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
            {visible.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 120}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
        {currency === "USD" && <p className="mt-16 text-sm text-muted-foreground">{t.common.approxUsd}</p>}
      </section>
      <Lookbook />
    </>
  );
}
