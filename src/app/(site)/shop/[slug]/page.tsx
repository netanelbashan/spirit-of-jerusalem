import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { productText, type Product } from "@/lib/catalog";
import { getProduct } from "@/lib/panel-data";
import { absoluteUrl, JsonLd, ORGANIZATION, pageHead } from "@/lib/seo";
import { ProductView } from "@/views/Product";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return getProduct(slug);
};
/** The first products have a picture made for link previews; newer ones use their own photograph. */
const sharePicture = ({ slug, images: [photo] }: Product) =>
  PRODUCTS.some((item) => item.slug === slug && item.images[0] === photo)
    ? { image: `/images/share-${slug}.jpg` }
    : { image: photo ?? "/images/share-pieces.jpg", imageSize: null };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const product = await find(props);
  if (!product) return { title: "Spirit of Jerusalem", robots: { index: false } };
  const name = productText(product, "name", "en");
  const head = pageHead({
    title: `${name} | Spirit of Jerusalem`,
    description: productText(product, "description", "en"),
    path: `/shop/${product.slug}`,
    ...sharePicture(product),
    imageAlt: name,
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
          name: productText(product, "name", "en"),
          description: productText(product, "description", "en"),
          image: absoluteUrl(sharePicture(product).image),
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
      <ProductView key={product.slug} product={product} />
    </>
  );
}
