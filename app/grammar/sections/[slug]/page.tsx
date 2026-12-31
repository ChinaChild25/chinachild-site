import LibraryArt from "@/components/content/LibraryArt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import { Seals } from "@/components/studio/ReferenceTiles";
import {
  getPublicGrammarSectionBySlug,
  getPublicGrammarSections,
} from "@/lib/content/grammar";
import { formatArticleCountRu } from "@/lib/content/labels";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";

export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const sections = await getPublicGrammarSections();
  return sections.map((section) => ({ slug: section.slug }));
}

type Props = { params: Promise<{ slug: string }> };

/** Search title in the words people use: «Наречия в китайском языке», «Грамматика HSK 1». */
function sectionTitle(titleRu: string): string {
  if (titleRu.startsWith("Новый HSK")) return `Грамматика ${titleRu.replace("Новый", "нового")}: правила с примерами`;
  if (titleRu.startsWith("HSK")) return `Грамматика ${titleRu}: правила с примерами`;
  if (/китайск/i.test(titleRu)) return `${titleRu}: правила и примеры`;
  if (/грамматик/i.test(titleRu)) return `${titleRu}: правила китайского с примерами`;
  return `${titleRu} в китайском языке: правила и примеры`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { section } = await getPublicGrammarSectionBySlug(slug);
  if (!section) {
    return {
      ...buildMetadata({
        title: "Раздел не найден | Грамматика ChinaChild",
        description: "Запрошенный раздел отсутствует.",
        path: "/grammar",
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: { canonical: absoluteUrl("/grammar") },
    };
  }
  return buildMetadata({
    title: sectionTitle(section.titleRu),
    description: `${section.descriptionRu ?? `Грамматика раздела «${section.titleRu}».`} В подборке ${formatArticleCountRu(section.articleCount)}: объяснения на русском, примеры с пиньинем и переводом.`,
    path: `/grammar/sections/${section.slug}`,
  });
}

export default async function GrammarSectionPage({ params }: Props) {
  const { slug } = await params;
  const { section, articles } = await getPublicGrammarSectionBySlug(slug);
  if (!section) notFound();

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Грамматика", path: "/grammar" },
          { name: section.titleRu, path: `/grammar/sections/${section.slug}` },
        ]}
      />
      <PageHero
        illustrationContent={<LibraryArt topic={section.slug} />}
        variant="sky"
        eyebrow="Раздел грамматики"
        title={section.titleRu}
        description={section.descriptionRu ?? `Статей в разделе: ${formatArticleCountRu(articles.length)}.`}
        secondaryCta={{ label: "Назад к грамматике", href: "/grammar" }}
      />

      <div className="cs cs-under">
        <section>
          {articles.length === 0 ? (
            <p>В этом разделе пока нет опубликованных статей.</p>
          ) : (
            <Seals rules={articles} summaries />
          )}
        </section>
      </div>
    </main>
  );
}
