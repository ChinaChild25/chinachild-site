import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import RuleNote from "@/components/studio/RuleNote";
import {
  getPublicGrammarArticleBySlug,
  getPublicGrammarSlugs,
} from "@/lib/content/grammar";
import { formatHskBadge } from "@/lib/content/labels";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";
import { createBreadcrumbNode } from "@/lib/schema";

export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getPublicGrammarSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicGrammarArticleBySlug(slug);
  if (!article) {
    return {
      ...buildMetadata({
        title: "Статья не найдена | Грамматика ChinaChild",
        description: "Запрошенная статья отсутствует в справочнике.",
        path: "/grammar",
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: { canonical: absoluteUrl("/grammar") },
    };
  }
  const summary = article.summary ?? `Правило китайской грамматики: ${article.title}.`;
  const description =
    summary.length < 110 ? `${summary} Правило и примеры с пиньинем и переводом.` : summary;
  return buildMetadata({
    title: `${article.title} — грамматика китайского | ChinaChild`,
    description,
    path: `/grammar/${article.slug}`,
    keywords: [
      article.title.toLowerCase(),
      "китайская грамматика",
      ...article.tags.map((tag) => tag.labelRu.toLowerCase()),
    ],
  });
}

export default async function GrammarArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublicGrammarArticleBySlug(slug);
  if (!article) notFound();

  const url = absoluteUrl(`/grammar/${article.slug}`);
  const badge = formatHskBadge(article.difficultyHskVersion, article.difficultyHskLevel);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        "@id": `${url}#article`,
        name: article.title,
        description: article.summary ?? undefined,
        url,
        inLanguage: "ru-RU",
        learningResourceType: "Правило грамматики",
        educationalLevel: badge ?? undefined,
        keywords: article.tags.map((tag) => tag.labelRu).join(", "),
      },
      {
        ...createBreadcrumbNode([
          { name: "Главная", path: "/" },
          { name: "Грамматика", path: "/grammar" },
          { name: article.title, path: `/grammar/${article.slug}` },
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
          { name: "Грамматика", path: "/grammar" },
          { name: article.title, path: `/grammar/${article.slug}` },
        ]}
      />
      <JsonLd data={graph} id={`grammar-${article.slug}-graph`} />

      <RuleNote article={article} />
    </main>
  );
}
