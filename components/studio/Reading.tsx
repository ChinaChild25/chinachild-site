import type { BlogPost } from "@/lib/blog";
import { ArticleGrid, ArticleRow } from "./Blog";

export function Articles({ title, posts }: { title: string; posts: readonly BlogPost[] }) {
  if (!posts.length) return null;
  return (
    <section>
      <ArticleRow title={title} posts={posts.slice(0, 6)} />
      {posts.length > 6 && (
        <details className="cs-more">
          <summary className="cs-btn cs-btn-s">Ещё статьи: {posts.length - 6}</summary>
          <ArticleGrid posts={posts.slice(6)} as="h3" />
        </details>
      )}
    </section>
  );
}
