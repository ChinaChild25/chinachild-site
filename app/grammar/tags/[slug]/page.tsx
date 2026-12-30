import LibraryArt from "@/components/content/LibraryArt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import { Rules, toRule } from "@/components/studio/Library";
import { getPublicGrammarTagBySlug, getPublicGrammarTags } from "@/lib/content/grammar";
import { formatArticleCountRu, tagGroupLabel } from "@/lib/content/labels";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";

export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const groups = await getPublicGrammarTags();
  return groups.flatMap((group) => group.tags.map((tag) => ({ slug: tag.slug })));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { tag } = await getPublicGrammarTagBySlug(slug);
  if (!tag) {
    return {
      ...buildMetadata({
        title: "Тег не найден | Грамматика ChinaChild",
        description: "Запрошенный тег отсутствует.",
        path: "/grammar/tags",
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: { canonical: absoluteUrl("/grammar/tags") },
    };
  }
  return buildMetadata({
    title: `Тег «${tag.labelRu}» — грамматика китайского | ChinaChild`,
    description: `Подборка статей грамматики по тегу «${tag.labelRu}». Группа: ${tagGroupLabel(tag.groupKey)}.`,
    path: `/grammar/tags/${tag.slug}`,
  });
}

export default async function GrammarTagPage({ params }: Props) {
  const { slug } = await params;
  const { tag, articles } = await getPublicGrammarTagBySlug(slug);
  if (!tag) notFound();

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Грамматика", path: "/grammar" },
          { name: "Теги", path: "/grammar/tags" },
          { name: tag.labelRu, path: `/grammar/tags/${tag.slug}` },
        ]}
      />
      <PageHero
        illustrationContent={<LibraryArt topic={tag.slug} />}
        variant="lime"
        eyebrow={tagGroupLabel(tag.groupKey)}
        title={tag.labelRu}
        description={`Подборка из ${formatArticleCountRu(articles.length)} по тегу «${tag.labelRu}».`}
        secondaryCta={{ label: "Все теги", href: "/grammar/tags" }}
      />

      <div className="cs cs-under">
        <section>
          {articles.length === 0 ? (
            <p>По этому тегу пока нет опубликованных статей.</p>
          ) : (
            <Rules rules={articles.map(toRule)} signs="lime" />
          )}
        </section>
      </div>
    </main>
  );
}
