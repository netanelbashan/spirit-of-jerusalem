import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { absoluteUrl, JsonLd, ORGANIZATION, pageHead } from "@/lib/seo";
import { ProductView } from "@/views/Product";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return PRODUCTS.find((item) => item.slug === slug);
};
const sharePicture = (slug: string) => `/images/share-${slug}.jpg`;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const product = await find(props);
  if (!product) return { title: "Spirit of Jerusalem", robots: { index: false } };
  const head = pageHead({
    title: `${product.name_en} | Spirit of Jerusalem`,
    description: product.description_en,
    path: `/shop/${product.slug}`,
    image: sharePicture(product.slug),
    imageAlt: product.name_en,
  });
  // Next has no "product" type, so the page writes that tag itself.
  const { type: _, ...openGraph } = head.openGraph as Record<string, unknown>;
  return { ...head, openGraph };
}

export default async function Page(props: Props) {
  const product = await find(props);
  if (!product) notFound();
  return (
    <>
      <meta property="og:type" content="product" />
      <JsonLd
        data={{
          "@type": "Product",
          name: product.name_en,
          description: product.description_en,
          image: absoluteUrl(sharePicture(product.slug)),
          brand: { "@type": "Brand", name: ORGANIZATION.name },
          offers: {
            "@type": "Offer",
            url: absoluteUrl(`/shop/${product.slug}`),
            price: product.price_ils,
            priceCurrency: "ILS",
            availability: `https://schema.org/${product.stock > 0 ? "InStock" : "OutOfStock"}`,
            seller: ORGANIZATION,
          },
        }}
      />
      <ProductView slug={product.slug} />
    </>
  );
}
