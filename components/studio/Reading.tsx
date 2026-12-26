import Link from "next/link";
import Deck from "./Deck";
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

const DECK = 6;
const COVER_TONES: readonly ToneName[] = ["violet", "orange", "blue", "lime"];

/** Статьи блога по теме: стопка обложек, остальные раскрываются списком. */
export function Articles({ title, posts }: { title: string; posts: readonly Article[] }) {
  if (posts.length === 0) return null;
  const rest = posts.slice(DECK);
  return (
    <section>
      <div className="cs-head">
        <h2>{title}</h2>
      </div>
      <Deck
        label={title}
        items={posts.slice(0, DECK).map((post, index) => ({
          key: post.slug,
          style: toneStyle(COVER_TONES[index % COVER_TONES.length]),
          card: (
            <article className={deck.article}>
              <small>
                <span>{post.category}</span>
                <span>{post.readingTime}</span>
              </small>
              <h3>
                <Link href={`/blog/${post.slug}`} draggable={false}>
                  {glue(post.title)}
                </Link>
              </h3>
              <p>{glue(post.description)}</p>
              <strong aria-hidden="true">Читать статью</strong>
              <b lang="zh" aria-hidden="true">
                {articleSign(post.title)}
              </b>
            </article>
          ),
        }))}
      />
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
