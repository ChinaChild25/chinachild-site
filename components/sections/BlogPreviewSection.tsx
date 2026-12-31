import Link from "next/link";
import { ArticleRow } from "@/components/studio/Blog";
import { buttonStyles } from "@/components/ui/button";
import type { BlogPost } from "@/lib/blog";

export default function BlogPreviewSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="blog" className="page-shell-wide section-space">
      <ArticleRow title="Последние статьи о китайском" posts={posts} feature plain />
      <div className="mt-8 flex justify-center">
        <Link href="/blog" className={buttonStyles({ variant: "secondary" })}>
          Открыть блог
        </Link>
      </div>
    </section>
  );
}
