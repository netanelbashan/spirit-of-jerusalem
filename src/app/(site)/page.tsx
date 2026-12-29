import { englishTexts } from "@/lib/panel-data";
import { absoluteUrl, JsonLd, ORGANIZATION, pageHead } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";
import {
  HomeCollections,
  HomeDoors,
  HomeFamily,
  HomeFeatured,
  HomeFinal,
  HomeHero,
  HomeInside,
  HomeProcess,
  HomeStudio,
  HomeWorkshops,
} from "@/views/Home";
import HomeBlocks from "@/panel/blocks/HomeBlocks";

export async function generateMetadata() {
  const en = await englishTexts();
  return pageHead({
    title: en.home.metaTitle,
    description: en.home.metaDescription,
    path: "/",
    image: "/images/logo-round.jpg",
    imageAlt: "Spirit of Jerusalem logo",
    imageSize: { width: 840, height: 840 },
  });
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            ORGANIZATION,
            {
              "@type": "WebSite",
              name: SITE_NAME,
              url: absoluteUrl("/"),
              publisher: { "@id": ORGANIZATION["@id"] },
            },
          ],
        }}
      />
      <HomeBlocks
        zones={{
          homehero: <HomeHero />,
          homedoors: <HomeDoors />,
          homefeatured: <HomeFeatured />,
          homeinside: <HomeInside />,
          homefamily: <HomeFamily />,
          homecollections: <HomeCollections />,
          homeprocess: <HomeProcess />,
          homeworkshops: <HomeWorkshops />,
          homestudio: <HomeStudio />,
          homefinal: <HomeFinal />,
        }}
      />
    </>
  );
}
