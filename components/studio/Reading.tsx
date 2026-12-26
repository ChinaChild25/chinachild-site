import Link from "next/link";
import { glue } from "./glue";
import { toneStyle, type ToneName } from "./tones";
import s from "./hubs.module.css";

type Article = { slug: string; category: string; title: string; description: string };

/** Статьи блога по теме: первые шесть сразу, остальные раскрываются. */
export function Articles({
  title,
  posts,
  tone,
}: {
  title: string;
  posts: readonly Article[];
  tone: ToneName;
}) {
  if (posts.length === 0) return null;
  const list = (items: readonly Article[]) => (
    <ul className={s.articles}>
      {items.map((post) => (
        <li key={post.slug}>
          <h3>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          <small>{post.category}</small>
          <p>{post.description}</p>
        </li>
      ))}
    </ul>
  );
  return (
    <section className={s.reading} style={toneStyle(tone)}>
      <div className={`cs-block cs-on ${s.shelf}`}>
        <h2>{title}</h2>
        <b lang="zh" aria-hidden="true">
          读
        </b>
      </div>
      <div>
        {list(posts.slice(0, 6))}
        {posts.length > 6 ? (
          <details className="cs-more">
            <summary>Ещё статьи: {posts.length - 6}</summary>
            {list(posts.slice(6))}
          </details>
        ) : null}
      </div>
    </section>
  );
}

/** Слова глоссария строкой ссылок. */
export function Terms({
  title,
  text,
  terms,
}: {
  title: string;
  text?: string;
  terms: readonly { slug: string; term: string }[];
}) {
  if (terms.length === 0) return null;
  return (
    <section className="cs-related">
      <div>
        <h2>{title}</h2>
        {text ? <p className={s.termsText}>{glue(text)}</p> : null}
      </div>
      <ul>
        {terms.map((term) => (
          <li key={term.slug}>
            <Link href={`/glossary/${term.slug}`}>{term.term}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
