import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import { PostList } from "@/components/studio/Library";
import { getAllPosts } from "@/lib/blog";
import { BLOG_HUBS } from "@/lib/blog-hubs";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Блог о китайском языке: слова, иероглифы, HSK — ChinaChild",
    description:
      "Статьи о китайском языке для начинающих: фразы с пиньинем и переводом, иероглифы, грамматика, подготовка к HSK, праздники и культура Китая.",
    path: "/blog",
    keywords: [
      "блог про китайский язык",
      "статьи про HSK",
      "китайский для детей",
      "китайский для взрослых",
    ],
  });
}

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Блог", path: "/blog" },
        ]}
      />
      <PageHero
        variant="lime"
        eyebrow="Блог"
        title="Статьи о китайском языке"
        description="Методика, разбор HSK, советы родителям и истории учеников — всё, что помогает учиться эффективнее."
        illustration="/heroes/blog.webp"
        illustrationAlt="Иероглиф 博客 блог"
        illustrationWidth={1254}
        illustrationHeight={1254}
      />

      <div className="cs cs-under">
        <section aria-label="Разделы блога">
          <div className="cs-head">
            <h2>Разделы блога</h2>
            <p>Статьи разбиты по темам&nbsp;— выберите интересующий раздел, чтобы найти материалы быстрее.</p>
          </div>
          <nav className="cs-chips" style={{ "--s-chip": "var(--s-soft)" } as CSSProperties}>
            {BLOG_HUBS.map((hub) => (
              <Link key={hub.slug} href={`/blog/category/${hub.slug}`}>
                {hub.heading}
              </Link>
            ))}
          </nav>
        </section>

        <section>
          <h2 className="cs-vh">Все статьи</h2>
          <PostList posts={posts} lead />
        </section>
      </div>
    </main>
  );
}
