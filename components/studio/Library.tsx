import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { formatPostDate, type BlogPost } from "@/lib/blog";
import { formatHskBadge, formatWordCountRu, hskVersionSlug } from "@/lib/content/labels";
import type { GrammarArticleCard, HskDeckSummary, HskVersionSummary } from "@/lib/content/types";
import { glue } from "./glue";
import { toneStyle, type ToneName } from "./tones";
import "./studio.css";
import s from "./library.module.css";

// Знак и цвет рубрики блога: по ним список читается без карточек.
const RUBRICS: Record<string, readonly [hanzi: string, tone: ToneName]> = {
  "Для начинающих": ["始", "violet"],
  Методика: ["学", "blue"],
  Культура: ["文", "orange"],
  Экзамены: ["考", "lime"],
  HSK: ["考", "lime"],
  Подготовка: ["考", "lime"],
  Сроки: ["时", "lime"],
  Грамматика: ["语", "blue"],
  Бизнес: ["商", "violet"],
  Карьера: ["工", "orange"],
  "Дети и подростки": ["童", "orange"],
  Документы: ["证", "blue"],
  "О школе": ["校", "violet"],
};

type Heading = "h2" | "h3";

/** Статьи блога списком: знак рубрики в круге, заголовок, краткое содержание. */
export function PostList({
  posts,
  as: Title = "h3",
  lead = false,
  plain = false,
}: {
  posts: readonly BlogPost[];
  as?: Heading;
  /** Первая статья крупно. */
  lead?: boolean;
  /** Без знаков: все статьи из одной рубрики. */
  plain?: boolean;
}) {
  return (
    <ul className={`${s.posts} ${lead ? s.withLead : ""} ${plain ? s.plain : ""}`}>
      {posts.map((post) => {
        const [hanzi, tone] = RUBRICS[post.category] ?? ["读", "violet"];
        return (
          <li key={post.slug} style={toneStyle(tone)}>
            {plain ? null : (
              <b lang="zh" aria-hidden="true">
                {hanzi}
              </b>
            )}
            <div>
              <Title>
                <Link href={`/blog/${post.slug}`}>{glue(post.title)}</Link>
              </Title>
              <p>{glue(post.excerpt)}</p>
              <small>
                <span>{post.category}</span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span>{post.readingTime}</span>
              </small>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Начало раздела блога: заголовок, вступление и знак рубрики. */
export function HubHead({ title, text, category }: { title: string; text: string; category: string }) {
  const [hanzi, tone] = RUBRICS[category] ?? ["读", "violet"];
  return (
    <section className={s.hub} style={toneStyle(tone)}>
      <div>
        <h1>{title}</h1>
        <p>{glue(text)}</p>
      </div>
      <b lang="zh" aria-hidden="true">
        {hanzi}
      </b>
    </section>
  );
}

/** Термины по алфавиту: буква слева, её слова справа. */
export function TermIndex({
  terms,
}: {
  terms: readonly { slug: string; term: string; shortDefinition: string }[];
}) {
  const letters = new Map<string, (typeof terms)[number][]>();
  for (const term of terms.toSorted((a, b) => a.term.localeCompare(b.term, "ru"))) {
    const letter = term.term[0].toUpperCase();
    letters.set(letter, [...(letters.get(letter) ?? []), term]);
  }
  return (
    <div className={s.index} style={toneStyle("violet")}>
      {[...letters].map(([letter, items]) => (
        <div key={letter}>
          <b aria-hidden="true">{letter}</b>
          <ul>
            {items.map((term) => (
              <li key={term.slug}>
                <h2>
                  <Link href={`/glossary/${term.slug}`}>{term.term}</Link>
                </h2>
                <p>{glue(term.shortDefinition)}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Уровни HSK полосами: длина полосы равна числу слов. */
export function LevelBars({ decks, tone }: { decks: readonly HskDeckSummary[]; tone: ToneName }) {
  const longest = Math.max(1, ...decks.map((deck) => deck.displayCount ?? 0));
  return (
    <ul className={s.bars} style={toneStyle(tone)}>
      {decks.map((deck) => {
        const planned = deck.displayCount ?? 0;
        const imported = deck.importedCount ?? 0;
        return (
          <li key={deck.id}>
            <Link href={`/dictionary/hsk/${hskVersionSlug(deck.hskVersion)}/${deck.hskLevel}`}>
              <span className={s.bar} style={{ "--share": planned / longest } as CSSProperties}>
                <b>{planned > 0 ? formatWordCountRu(planned) : "Скоро"}</b>
              </span>
              <span className={s.barText}>
                <strong>{deck.title.replace(" · ", ", ")}</strong>
                {deck.description ? <span>{glue(deck.description)}</span> : null}
                {imported > 0 && imported < planned ? <span>Загружено: {imported}</span> : null}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

type Rule = {
  key: string;
  /** Нет адреса — статья ещё не вышла. */
  slug?: string;
  title: string;
  summary?: string | null;
  labels: readonly string[];
};

export function toRule(article: GrammarArticleCard): Rule {
  const badge = formatHskBadge(article.difficultyHskVersion, article.difficultyHskLevel);
  return {
    key: article.id,
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    labels: [
      ...(badge ? [badge] : []),
      ...article.sections.slice(0, 2).map((section) => section.titleRu),
      ...article.tags.slice(0, 3).map((tag) => tag.labelRu),
    ],
  };
}

/** Правила грамматики открытым списком. */
export function Rules({
  rules,
  numbered = false,
}: {
  rules: readonly Rule[];
  /** Темы идут по порядку изучения. */
  numbered?: boolean;
}) {
  return (
    <ul className={numbered ? `${s.rules} ${s.numbered}` : s.rules}>
      {rules.map((rule) => (
        <li key={rule.key}>
          <h3>{rule.slug ? <Link href={`/grammar/${rule.slug}`}>{rule.title}</Link> : rule.title}</h3>
          {rule.summary ? <p>{glue(rule.summary)}</p> : null}
          <small className={s.labels}>
            {[...new Set(rule.labels)].map((label) => (
              <span key={label}>{label}</span>
            ))}
          </small>
        </li>
      ))}
    </ul>
  );
}

/** Шкалы HSK: площадь круга равна числу слов. */
export function Scales({ versions }: { versions: readonly HskVersionSummary[] }) {
  const largest = Math.max(1, ...versions.map((version) => version.totalPlanned));
  return (
    <ul className={s.scales}>
      {versions.map((version) => (
        <li
          key={version.id}
          style={{ "--size": Math.sqrt(version.totalPlanned / largest) } as CSSProperties}
        >
          <b aria-hidden="true">{version.totalPlanned}</b>
          <div>
            <h2>
              <Link href={`/dictionary/hsk/${hskVersionSlug(version.id)}`}>{version.label}</Link>
            </h2>
            <p>{glue(version.description)}</p>
            <small className={s.labels}>
              <span>
                {formatWordCountRu(version.totalPlanned)} в плане
                {version.totalImported > 0 ? `, загружено ${version.totalImported}` : ""}
              </span>
            </small>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Раздел справочной страницы: заголовок слева, список справа. */
export function Aside({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children: ReactNode;
}) {
  return (
    <section className={s.aside}>
      <div>
        <h2>{title}</h2>
        {text ? <p>{glue(text)}</p> : null}
      </div>
      <div>{children}</div>
    </section>
  );
}
