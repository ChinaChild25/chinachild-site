import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ArticleGrid, BlogNav } from "@/components/studio/Blog";
import s from "@/components/studio/blog.module.css";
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

      <div className={s.page}>
        <h1>{hub.heading}</h1>
        <BlogNav active={hub.slug} />
        {posts.length ? <ArticleGrid posts={posts} /> : <p>Пока в этой категории нет статей.</p>}
        <p className={s.intro}>{hub.intro}</p>
        {hub.relatedTerms?.length ? (
          <section className={s.terms}>
            <h2>Связанные термины</h2>
            {terms.filter(term => hub.relatedTerms?.includes(term.slug)).map(term => (
              <Link key={term.slug} href={`/glossary/${term.slug}`}>{term.term}</Link>
            ))}
          </section>
        ) : null}
      </div>
    </main>
  );
}
