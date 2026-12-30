import Link from "next/link";
import { getStrokes } from "@/lib/content/strokes";
import type { GlossaryTerm } from "@/lib/glossary";
import { termParts, termSign } from "@/lib/glossary-parts";
import { BigInk } from "./Ink";
import { Zh } from "./Zh";
import "./studio.css";
import s from "./theses.module.css";

type Near = Pick<GlossaryTerm, "slug" | "term" | "shortDefinition">;

/** Страница термина: крупный знак, вступление и мысли, которые раскрываются по одной. */
export default async function TermTheses({ term, related }: { term: GlossaryTerm; related: readonly Near[] }) {
  const { lead, parts } = termParts(term);
  const sign = termSign(term.slug);
  // Тексты терминов лежат в этом же репозитории (content/glossary), чужого HTML здесь нет.
  const html = (value: string) => ({ __html: value });
  return (
    <article className={`cs cs-under ${s.theses}`} itemScope itemType="https://schema.org/DefinedTerm">
      <section>
        <BigInk look="word" text={sign} strokes={await getStrokes(sign)} />
        <h1 itemProp="name"><Zh>{term.term}</Zh></h1>
        <p className="cs-lead" itemProp="description">{term.shortDefinition}</p>
        <p className={s.date}>
          Обновлено{" "}
          <time dateTime={term.updatedAt} itemProp="dateModified">
            {new Date(term.updatedAt).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}
          </time>
        </p>
      </section>

      <section>
        <div className={s.lead} dangerouslySetInnerHTML={html(lead)} />
        <div className={s.list}>
          {parts.map((part, i) =>
            !part.title ? (
              <div key={i} className={`${s.text} ${s.loose}`} dangerouslySetInnerHTML={html(part.html)} />
            ) : part.html ? (
              <details key={i} name="term">
                <summary>
                  <h2><Zh>{part.title}</Zh></h2>
                  {part.sign ? <b lang="zh" aria-hidden="true">{part.sign}</b> : null}
                </summary>
                <div className={s.text} dangerouslySetInnerHTML={html(part.html)} />
              </details>
            ) : (
              <p key={i} className={s.only}>
                <span><Zh>{part.title}</Zh></span>
                {part.sign ? <b lang="zh" aria-hidden="true">{part.sign}</b> : null}
              </p>
            ),
          )}
        </div>
      </section>

      <section className={`cs-block ${s.action}`}>
        <h2>Хотите освоить {term.term} на практике?</h2>
        <p>Запишитесь на бесплатный пробный урок: преподаватель оценит ваш уровень и подберёт подходящий курс.</p>
        <div className="cs-actions">
          <Link href="/courses/online-chinese" className="cs-btn cs-btn-w">Курс с нуля</Link>
          <Link href="/courses/hsk-preparation" className="cs-btn cs-btn-g">Подготовка к HSK</Link>
          <Link href="/glossary" className="cs-btn cs-btn-g">Все термины</Link>
        </div>
      </section>

      {related.length ? (
        <section className={s.near}>
          <h2>Связанные термины</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/glossary/${item.slug}`} prefetch={false}>
                  <b lang="zh" aria-hidden="true">{termSign(item.slug)}</b>
                  <span>{item.term}</span>
                  <small>{item.shortDefinition}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
