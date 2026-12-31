import Link from "next/link";
import { BlogArt } from "@/components/content/BlogArt";
import { formatShortPostDate, type BlogPost } from "@/lib/blog";
import { BLOG_HUBS } from "@/lib/blog-hubs";
import Deck from "./Deck";
import s from "./blog.module.css";

type Posts = { posts: readonly BlogPost[] };

export function BlogNav({ active = "" }: { active?: string }) {
  return (
    <nav className={s.nav} aria-label="Рубрики блога">
      <Link href="/blog" aria-current={!active ? "page" : undefined}>Все статьи</Link>
      {BLOG_HUBS.map(hub => (
        <Link key={hub.slug} href={`/blog/category/${hub.slug}`} aria-current={active === hub.slug ? "page" : undefined}>
          {hub.slug === "hsk" ? "HSK и экзамены" : hub.category}
        </Link>
      ))}
    </nav>
  );
}

function Cards({ posts, as: Title, format }: Posts & { as: "h2" | "h3"; format: "list" | "row" | "feature" }) {
  return posts.map(post => (
    <li key={post.slug} className={s.item} data-format={format}>
      <Link href={`/blog/${post.slug}`} className={s.link}>
        <div className={s.cover}>
          <BlogArt slug={post.slug} />
        </div>
        <div className={s.body}>
          <Title>{post.title}</Title>
          {format !== "feature" && <p>{post.excerpt}</p>}
          <div className={s.meta}>
            <span>{post.category}</span>
            {format === "list" && <time dateTime={post.date}>{formatShortPostDate(post.date)}</time>}
            <span>{post.readingTime.replace(/^(\d+).*/, "$1 мин")}</span>
          </div>
        </div>
      </Link>
    </li>
  ));
}

export function ArticleGrid({ posts, as = "h2" }: Posts & { as?: "h2" | "h3" }) {
  return <ul className={s.grid}><Cards posts={posts} as={as} format="list" /></ul>;
}

export function ArticleRow({ title, posts, feature = false, plain = false, more = false }: Posts & { title: string; feature?: boolean; plain?: boolean; more?: boolean }) {
  if (!posts.length) return null;
  return (
    <Deck title={title} feature={feature} plain={plain} more={more}>
      <Cards posts={posts} as="h3" format={more ? "list" : feature ? "feature" : "row"} />
    </Deck>
  );
}
