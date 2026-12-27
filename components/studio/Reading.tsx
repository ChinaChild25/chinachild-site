import Link from "next/link";
import Deck from "./Deck";
import { LinkLine } from "./Flow";
import { glue } from "./glue";
import { articleSign } from "./signs";
import { toneStyle, type ToneName } from "./tones";
import deck from "./deck.module.css";
import s from "./hubs.module.css";

type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  readingTime: string;
};

/** Сколько обложек видно в веере. */
export const FAN = 6;
const COVER_TONES: readonly ToneName[] = ["violet", "orange", "blue", "lime"];

/** Веер обложек: передняя статья открыта, остальные видны знаками. */
export function ArticleFan({
  label,
  posts,
  as: Title = "h3",
}: {
  label: string;
  posts: readonly Article[];
  as?: "h2" | "h3";
}) {
  return (
    <Deck
      label={label}
      items={posts.map((post, index) => ({
        key: post.slug,
        style: toneStyle(COVER_TONES[index % COVER_TONES.length]),
        card: (
          <article className={deck.article}>
            <small>
              <span>{post.category}</span>
              <span>{post.readingTime}</span>
            </small>
            <Title>
              <Link href={`/blog/${post.slug}`} draggable={false}>
                {glue(post.title)}
              </Link>
            </Title>
            <p>{glue(post.description)}</p>
            <strong aria-hidden="true">Читать статью</strong>
            <b lang="zh" aria-hidden="true">
              {articleSign(post.title)}
            </b>
          </article>
        ),
      }))}
    />
  );
}

/** Статьи блога по теме: веер обложек, остальные раскрываются списком. */
export function Articles({ title, posts }: { title: string; posts: readonly Article[] }) {
  if (posts.length === 0) return null;
  const rest = posts.slice(FAN);
  return (
    <section>
      <div className="cs-head">
        <h2>{title}</h2>
      </div>
      <ArticleFan label={title} posts={posts.slice(0, FAN)} />
      {rest.length > 0 ? (
        <details className="cs-more">
          <summary>Ещё статьи: {rest.length}</summary>
          <ul className={s.articles}>
            {rest.map((post) => (
              <li key={post.slug}>
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <small>{post.readingTime}</small>
                <p>{post.description}</p>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  );
}

/** Слова глоссария строкой ссылок. */
export function Terms({
  title,
  text,
  terms,
  tone,
}: {
  title: string;
  text?: string;
  terms: readonly { slug: string; term: string }[];
  tone: ToneName;
}) {
  return (
    <LinkLine
      title={title}
      text={text}
      links={terms.map((term) => ({ title: term.term, href: `/glossary/${term.slug}` }))}
      tone={tone}
    />
  );
}
