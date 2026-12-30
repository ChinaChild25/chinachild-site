import { libraryImage } from "@/lib/library-art";
import LibraryArt from "@/components/content/LibraryArt";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { getPublicHskVersions } from "@/lib/content/dictionary";
import { Scales } from "@/components/studio/Library";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";
import { createBreadcrumbNode } from "@/lib/schema";

export const revalidate = false;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "HSK словарь — Новый HSK 3.0 и HSK 2.0 | ChinaChild",
    description:
      "Списки слов HSK по обеим шкалам: Новый HSK 3.0 (уровни 1–6 и 7–9) и классический HSK 2.0 (HSK 1–6). Бесплатные карточки с пиньинем и переводом.",
    path: "/dictionary/hsk",
  });
}

export default async function DictionaryHskPage() {
  const versions = await getPublicHskVersions();
  const url = absoluteUrl("/dictionary/hsk");
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: "HSK — шкалы и уровни",
        url,
        image: absoluteUrl(libraryImage("stairs")),
        inLanguage: "ru-RU",
        description: "Списки слов по шкалам Новый HSK 3.0 и HSK 2.0.",
      },
      {
        ...createBreadcrumbNode([
          { name: "Главная", path: "/" },
          { name: "Словарь", path: "/dictionary" },
          { name: "HSK", path: "/dictionary/hsk" },
        ]),
        "@id": `${url}#breadcrumb`,
      },
    ],
  };
  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Словарь", path: "/dictionary" },
          { name: "HSK", path: "/dictionary/hsk" },
        ]}
      />
      <JsonLd data={graph} id="dictionary-hsk-graph" />
      <PageHero
        illustrationContent={<LibraryArt name="stairs" />}
        variant="violet"
        eyebrow="HSK"
        title="HSK — шкалы и уровни"
        description="Выберите шкалу: новая редакция HSK 3.0 или классическая HSK 2.0."
        secondaryCta={{ label: "К словарю", href: "/dictionary" }}
      />

      <div className="cs cs-under">
        <section>
          <Scales versions={versions} />
        </section>
      </div>
    </main>
  );
}
