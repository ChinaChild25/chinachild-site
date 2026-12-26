import type { BlogPost } from "@/lib/blog";
import { PostList } from "@/components/studio/Library";

/** Похожие статьи под материалом: тот же список, что в ленте блога. */
export default function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;

  return (
    <div className="cs cs-under">
      <section aria-label="Похожие статьи">
        <div className="cs-head">
          <h2>Читайте дальше</h2>
        </div>
        <PostList posts={posts} />
      </section>
    </div>
  );
}
