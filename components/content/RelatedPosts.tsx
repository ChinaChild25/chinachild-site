import type { BlogPost } from "@/lib/blog";
import { ArticleRow } from "@/components/studio/Blog";
import s from "./article.module.css";

export default function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null;
  return (
    <section className={s.more}>
      <ArticleRow title="Больше статей из блога" posts={posts} more />
    </section>
  );
}
