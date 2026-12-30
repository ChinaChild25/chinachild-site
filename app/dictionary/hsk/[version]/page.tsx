import { libraryImage } from "@/lib/library-art";
import LibraryArt from "@/components/content/LibraryArt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { LevelBars } from "@/components/studio/Library";
import {
  getPublicHskLevels,
  getPublicHskVersions,
} from "@/lib/content/dictionary";
import {
  formatWordCountRu,
  hskVersionLabel,
  hskVersionSlug,
  normalizeHskVersionParam,
} from "@/lib/content/labels";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";
import { createBreadcrumbNode } from "@/lib/schema";

export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ version: string }>> {
  const versions = await getPublicHskVersions();
  return versions.map((version) => ({ version: hskVersionSlug(version.id) }));
}

type Props = { params: Promise<{ version: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { version: versionParam } = await params;
  const version = normalizeHskVersionParam(versionParam);
  if (!version) {
    return {
      ...buildMetadata({
        title: "Шкала HSK не найдена | ChinaChild",
        description: "Запрошенная шкала HSK не существует.",
        path: "/dictionary/hsk",
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: { canonical: absoluteUrl("/dictionary/hsk") },
    };
  }
  return buildMetadata({
    title: `${hskVersionLabel(version)} — все уровни словаря | ChinaChild`,
    description: `Все уровни ${hskVersionLabel(version)}: слова, пиньинь, переводы. Бесплатный справочник ChinaChild.`,
    path: `/dictionary/hsk/${versionParam}`,
  });
}

export default async function HskVersionPage({ params }: Props) {
  const { version: versionParam } = await params;
  const version = normalizeHskVersionParam(versionParam);
  if (!version) notFound();
  const decks = await getPublicHskLevels(version);
  const versionLabel = hskVersionLabel(version);
  const url = absoluteUrl(`/dictionary/hsk/${versionParam}`);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: versionLabel,
        url,
        image: absoluteUrl(libraryImage(version === "3.0" ? "modern" : "classic")),
        inLanguage: "ru-RU",
        description: `Все уровни шкалы ${versionLabel} с пиньинем и переводами.`,
      },
      {
        ...createBreadcrumbNode([
          { name: "Главная", path: "/" },
          { name: "Словарь", path: "/dictionary" },
          { name: "HSK", path: "/dictionary/hsk" },
          { name: versionLabel, path: `/dictionary/hsk/${versionParam}` },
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
          { name: versionLabel, path: `/dictionary/hsk/${versionParam}` },
        ]}
      />
      <JsonLd data={graph} id={`dictionary-hsk-${versionParam}-graph`} />
      <PageHero
        illustrationContent={<LibraryArt name={version === "3.0" ? "modern" : "classic"} />}
        variant="violet"
        eyebrow="HSK"
        title={versionLabel}
        description={`Все уровни шкалы ${versionLabel} — кликните по карточке, чтобы открыть список слов.`}
        secondaryCta={{ label: "Все шкалы HSK", href: "/dictionary/hsk" }}
      />

      <div className="cs cs-under">
        <section>
          {decks.length === 0 ? (
            <p>Уровни для этой шкалы ещё не подготовлены.</p>
          ) : (
            <>
              <div className="cs-head">
                <p>
                  Всего по плану: {formatWordCountRu(decks.reduce((sum, d) => sum + (d.displayCount ?? 0), 0))}.
                </p>
              </div>
              <LevelBars decks={decks} tone="violet" />
            </>
          )}
        </section>
      </div>
    </main>
  );
}
