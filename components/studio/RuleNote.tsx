import Link from "next/link";
import type { CSSProperties } from "react";
import { readLesson, schemeTiles, type Example } from "@/lib/content/grammar-lesson";
import { getPublicGrammarCards, getRelatedGrammarArticles } from "@/lib/content/grammar";
import { formatHskBadge } from "@/lib/content/labels";
import { platformLinks } from "@/lib/content/platform-links";
import { getStrokes } from "@/lib/content/strokes";
import type { GrammarArticleDetail } from "@/lib/content/types";
import { BigInk, Tracing, type Phrase } from "./Ink";
import { ruleSign } from "./rule-signs";
import { ruleTint } from "./rule-topics";
import { Seals, WordStrips } from "./ReferenceTiles";
import { Zh } from "./Zh";
import "./studio.css";
import s from "./note.module.css";

/** Страница правила: тетрадь с прописями в цвете своей темы. */
export default async function RuleNote({ article }: { article: GrammarArticleDetail }) {
  const { parts, related, words } = readLesson(article.blocks);
  const sign = ruleSign(article.title);
  const keys = (article.title.match(/[\u4e00-\u9fff]+/g) ?? []).toSorted((a, b) => b.length - a.length);
  const hasRelated = article.blocks.some((block) => block.blockType === "related");
  const [strokes, traced, next] = await Promise.all([
    getStrokes(sign),
    getStrokes(keys.join("")),
    hasRelated ? getPublicGrammarCards(related.map((item) => item.slug)) : getRelatedGrammarArticles(article.slug),
  ]);
  const badge = formatHskBadge(article.difficultyHskVersion, article.difficultyHskLevel);
  const phrase = (example: Example): Phrase => {
    const key = keys.find((word) => example.hanzi.includes(word)) ?? "";
    return {
      hanzi: example.hanzi.replace(/。$/, ""),
      pinyin: example.pinyin,
      ru: example.ru,
      literal: example.literal || undefined,
      audio: example.audio || undefined,
      lazy: { ownerType: "grammar_example", ownerId: example.blockId, index: example.index },
      from: key ? example.hanzi.indexOf(key) : 0,
      size: key.length,
    };
  };
  const firstExamples = parts.findIndex((part) => part.examples.length > 0);

  return (
    <article className={`cs cs-under ${s.note}`} style={ruleTint(article)} itemScope itemType="https://schema.org/LearningResource">
      <section className={s.top}>
        <div>
          <h1 itemProp="name"><Zh>{article.title}</Zh></h1>
          {article.summary ? <p className="cs-lead" itemProp="description"><Zh>{article.summary}</Zh></p> : null}
          <p className={s.meta}>
            {[...new Set([badge, ...article.sections.slice(0, 2).map((section) => section.titleRu)])].map((label) =>
              label ? <span key={label}>{label}</span> : null,
            )}
          </p>
          {article.tags.length ? (
            <ul className={`cs-chips ${s.tags}`}>
              {article.tags.map((tag) => (
                <li key={tag.id}><Link href={`/grammar/tags/${tag.slug}`} prefetch={false}>{tag.labelRu}</Link></li>
              ))}
            </ul>
          ) : null}
        </div>
        <BigInk look="cells" text={sign} strokes={strokes} />
      </section>

      {parts.map((part, index) => {
        const phrases = part.examples.map(phrase);
        const own = phrases.some((item) => item.size > 0);
        return (
          <section key={index} className={s.part}>
            {part.title || part.text.length ? (
              <div className={s.how}>
                {part.title ? <h2><Zh>{part.title}</Zh></h2> : null}
                {part.text.length ? <div>{part.text.map((line) => <p key={line} className="cs-lead"><Zh>{line}</Zh></p>)}</div> : null}
              </div>
            ) : null}

            {part.schemes.map((scheme, i) => {
              const tiles = schemeTiles(scheme.parts, parts.flatMap((item) => item.examples));
              // Роль занимает примерно две клетки: по сумме подбирается размер строки.
              const size = tiles.reduce((n, tile) => n + ("zh" in tile ? tile.zh.length : 1.8), 0);
              return (
                <figure key={i} className={s.scheme}>
                  {scheme.label ? <figcaption>{scheme.label}</figcaption> : null}
                  <ol style={{ "--n": size } as CSSProperties}>
                    {tiles.map((tile, k) => (
                      <li key={k}>
                        {"zh" in tile ? (
                          <span lang="zh">{[...tile.zh].map((c, j) => <b key={j}>{c}</b>)}</span>
                        ) : (
                          <span>{tile.role}</span>
                        )}
                        {tile.note ? <small><Zh>{tile.note}</Zh></small> : null}
                      </li>
                    ))}
                  </ol>
                  {scheme.note ? <p><Zh>{scheme.note}</Zh></p> : null}
                </figure>
              );
            })}

            {part.formulas.map((item, i) => (
              <p key={i} className={s.formula}>
                {item.formula ? <Zh>{item.formula}</Zh> : null}
                {item.note ? <small><Zh>{item.note}</Zh></small> : null}
              </p>
            ))}

            {phrases.length ? (
              <div className={s.examples}>
                {index === firstExamples ? (
                  <div className="cs-head">
                    <h2>{own ? <>Обведите <i lang="zh">{keys[0]}</i></> : "Послушайте и повторите"}</h2>
                    <p>{own ? "Нажмите на бледный иероглиф: он напишется по чертам. Значок слева включает фразу." : "Значок слева включает фразу."}</p>
                  </div>
                ) : null}
                <Tracing phrases={phrases} strokes={traced} />
              </div>
            ) : null}

            {part.callouts.length || part.lists.length ? (
              <div className={s.care}>
                {part.callouts.map((line) => <p key={line}><Zh>{line}</Zh></p>)}
                {part.lists.map((list) => (
                  <div key={list.title + list.items[0]}>
                    <h2><Zh>{list.title || "Как проверить себя"}</Zh></h2>
                    <ol>{list.items.map((item) => <li key={item}><Zh>{item}</Zh></li>)}</ol>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        );
      })}

      {words.length ? (
        <section className={s.words}>
          <h2>Слова из примеров</h2>
          <WordStrips words={words} />
        </section>
      ) : null}

      <section className={`cs-block ${s.action}`}>
        <h2>Тренируйте это правило в платформе</h2>
        <p>
          В личном кабинете доступны интерактивные упражнения, аудио и карточки SRS. С преподавателем правило быстрее переходит в речь:
          посмотрите{" "}
          <Link href="/courses" prefetch={false} className="cs-link">курсы китайского языка</Link> или{" "}
          <Link href="/repetitor-kitayskogo" prefetch={false} className="cs-link">занятия с репетитором</Link>.
        </p>
        <div className="cs-actions">
          <Link href="/free-trial" className="cs-btn cs-btn-w" data-floating-cta-suppress="true">Записаться на пробный урок</Link>
          <a href={platformLinks.grammarArticle(article.slug)} target="_blank" rel="noreferrer" className="cs-btn cs-btn-g">Открыть на платформе</a>
          <Link href="/grammar" className="cs-btn cs-btn-g">Все правила</Link>
        </div>
      </section>

      {next.length ? (
        <section className={s.next}>
          <h2>{hasRelated ? "Что посмотреть дальше" : "Похожие правила"}</h2>
          <Seals rules={next} />
        </section>
      ) : null}
    </article>
  );
}
