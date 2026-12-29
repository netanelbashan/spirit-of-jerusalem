"use client";

import { T } from "@/components/site/T";
import { useProducts } from "@/lib/site-data";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { Lookbook } from "@/components/site/Lookbook";
import { Reveal } from "@/components/site/Reveal";
import { useI18n } from "@/i18n";
import { CATEGORIES, inStockFirst, isCategory } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ShopView() {
  const { t, currency } = useI18n();
  const search = useSearchParams();
  const asked = search.get("category");
  const category = asked && isCategory(asked) ? asked : undefined;
  const q = search.get("q")?.slice(0, 80) || undefined;
  /** The filters live in the address; changing them never asks the server for the page again. */
  const show = (
    next: { category?: string | undefined; q?: string | undefined },
    replace = false,
  ) => {
    const kept = new URLSearchParams();
    if (next.category) kept.set("category", next.category);
    if (next.q) kept.set("q", next.q);
    const address = kept.size ? `/shop?${kept}` : "/shop";
    window.history[replace ? "replaceState" : "pushState"](null, "", address);
  };
  const products = useProducts();

  // With a small collection, filters and search only get in the way.
  const filters = CATEGORIES.filter(
    (item) => item === category || products.some((product) => product.category === item),
  );
  const searchable = products.length > 8 || q !== undefined;

  const term = (q ?? "").trim().toLowerCase();
  const visible = products
    .filter((product) => {
      if (category && product.category !== category) return false;
      if (!term) return true;
      return [
        product.name_en,
        product.name_he,
        product.description_en,
        product.description_he,
        product.materials_en,
        product.materials_he,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);
    })
    .sort(inStockFirst);

  const chip = (active: boolean) =>
    cn(
      "min-h-11 cursor-pointer rounded-full border px-5 text-base transition-colors duration-200",
      active ? "border-navy bg-navy text-background" : "border-border hover:border-navy",
    );

  return (
    <>
      <PageHero title={<T k="shop.title" />} lead={<T k="shop.lead" />} pendants="shop" />
      <section className="mx-auto mt-10 max-w-7xl px-5 md:mt-14 md:px-10">
        {(filters.length > 1 || searchable) && (
          <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-center lg:justify-between">
            {filters.length > 1 && (
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.home.collectionsEyebrow}
              >
                <button
                  type="button"
                  aria-pressed={!category}
                  className={chip(!category)}
                  onClick={() => show({ q })}
                >
                  <T k="categories.all" />
                </button>
                {filters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    className={chip(category === item)}
                    onClick={() => show({ q, category: item })}
                  >
                    <T k={`categories.${item}.name`} />
                  </button>
                ))}
              </div>
            )}
            {searchable && (
              <label className="relative block w-full lg:w-72">
                <span className="sr-only">
                  {t.shop.search}
                </span>
                <Search
                  className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  strokeWidth={1.4}
                />
                <input
                  type="search"
                  value={q ?? ""}
                  placeholder={t.shop.search}
                  className="field ps-11"
                  onChange={(event) => {
                    show({ category, q: event.target.value }, true);
                  }}
                />
              </label>
            )}
          </div>
        )}

        {visible.length === 0 ? (
          <div className="py-20 text-center">
            <p className="mx-auto max-w-md font-serif text-2xl">
              {term ? <T k="shop.noMatch" /> : <T k="shop.empty" />}
            </p>
            <button type="button" className="btn btn-line mt-7" onClick={() => show({})}>
              <T k="categories.all" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
            {visible.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 120}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
        <p className="mt-12 max-w-2xl leading-relaxed text-muted-foreground">
          <T k="shop.photoNote" />
        </p>
        <p className="mt-6 max-w-2xl font-serif text-2xl text-gold-deep">
          <T k="shop.comingSoon" />
        </p>
        {currency === "USD" && (
          <p className="mt-16 text-sm text-muted-foreground">
            <T k="common.approxUsd" />
          </p>
        )}
      </section>
      <Lookbook />
    </>
  );
}
