import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { Essay } from "@/components/studio/Blocks";
import { RubricArticles } from "@/components/studio/Blog";
import { HubHead } from "@/components/studio/Library";
import { Terms } from "@/components/studio/Reading";
import { getAllPosts } from "@/lib/blog";
import { BLOG_HUBS, getHubBySlug, isPostInHub } from "@/lib/blog-hubs";
import { getAllGlossaryTerms } from "@/lib/glossary";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/site-config";

export function generateStaticParams() {
  return BLOG_HUBS.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hub = getHubBySlug(slug);
  if (!hub) {
    return buildMetadata({
      title: "Категория не найдена | Блог ChinaChild",
      description: "Раздел блога не существует.",
      path: `/blog/category/${slug}`,
    });
  }
  return buildMetadata({
    title: hub.title,
    description: hub.description,
    path: `/blog/category/${hub.slug}`,
    keywords: hub.keywords,
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hub = getHubBySlug(slug);
  if (!hub) notFound();

  const [allPosts, terms] = await Promise.all([getAllPosts(), getAllGlossaryTerms()]);
  const posts = allPosts.filter((p) => isPostInHub(hub, p));

  // ItemList schema — Yandex и Google любят, когда категории
  // декларируют структуру списка статей.
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/blog/category/${hub.slug}#itemlist`,
    name: hub.heading,
    description: hub.intro,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: absoluteUrl(`/blog/${post.slug}`),
      name: post.title,
    })),
  };


  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Блог", path: "/blog" },
          { name: hub.heading, path: `/blog/category/${hub.slug}` },
        ]}
      />
      <JsonLd data={itemListSchema} id={`category-${hub.slug}-list`} />

      <div className="cs cs-under">
        <HubHead title={hub.heading} text={hub.intro} category={hub.category} />

        {posts.length === 0 ? (
          <section>
            <p>
              Пока в этой категории нет статей. Загляните в общий блог&nbsp;— там есть материалы о
              других сторонах изучения китайского.
            </p>
          </section>
        ) : (
          <RubricArticles label={hub.heading} posts={posts} />
        )}

        {hub.relatedTerms && hub.relatedTerms.length > 0 ? (
          <Terms
            tone="violet"
            title="Связанные термины"
            text="Чтобы лучше разобраться в теме, посмотрите словарные статьи нашего глоссария."
            terms={terms.filter((term) => hub.relatedTerms?.includes(term.slug))}
          />
        ) : null}

        <Essay title="Все статьи блога" sign={["读", "dú", "читать"]} tone="blue">
          <p className="cs-lead">
            Полный список материалов: методика, грамматика, подготовка к HSK, бизнес-китайский,
            истории учеников и преподавателей школы.
          </p>
          <div className="cs-actions">
            <Link href="/blog" className="cs-btn">
              Открыть весь блог
            </Link>
          </div>
        </Essay>
      </div>
    </main>
  );
}
