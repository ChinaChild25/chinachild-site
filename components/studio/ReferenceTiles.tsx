import Link from "next/link";
import type { CSSProperties } from "react";
import { formatHskBadge } from "@/lib/content/labels";
import type { GrammarArticleCard } from "@/lib/content/types";
import { glue } from "./glue";
import { ruleSign } from "./rule-signs";
import { ruleTint } from "./rule-topics";
import { Zh } from "./Zh";
import "./studio.css";
import s from "./reference.module.css";

/** Форма печати зависит от числа знаков: для одного знака форм несколько. */
const ONE = ["round", "square", "arch", "drop", "eight"];
const TWO = ["round", "square"];
const STRIP = ["round", "arch", "square", "leaf", "dome", "drop"];

/** Правила печатями: цвет от темы, под курсором печать меняет форму. */
export function Seals({ rules, summaries = false }: { rules: readonly GrammarArticleCard[]; summaries?: boolean }) {
  let one = 0;
  let two = 0;
  return (
    <ul className={`${s.seals} ${summaries ? s.wide : ""}`}>
      {rules.map((rule) => {
        const sign = ruleSign(rule.title);
        const shape = sign.length === 1 ? ONE[one++ % ONE.length] : TWO[two++ % TWO.length];
        return (
          <li key={rule.id} style={ruleTint(rule)}>
            <Link href={`/grammar/${rule.slug}`} prefetch={false}>
              <span className={s.seal} data-shape={shape} data-n={sign.length} aria-hidden="true">
                {[...sign].map((c, i) => <b key={i} lang="zh">{c}</b>)}
              </span>
              <h3><Zh>{rule.title}</Zh></h3>
              {summaries && rule.summary ? <p>{glue(rule.summary)}</p> : null}
              <small>{formatHskBadge(rule.difficultyHskVersion, rule.difficultyHskLevel)}</small>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export type StripWord = { slug: string; hanzi: string; pinyin?: string | null; ru?: string | null };

/** Слова прописью: у каждого иероглифа своя клетка, у каждой полоски своя форма. */
export function WordStrips({ words, shift = 0 }: { words: readonly StripWord[]; shift?: number }) {
  return (
    <ul className={s.strips}>
      {words.map((word, i) => {
        const signs = [...word.hanzi];
        return (
          <li key={word.slug} data-n={signs.length} style={{ "--n": signs.length } as CSSProperties}>
            <Link href={`/dictionary/word/${word.slug}`} prefetch={false}>
              <span className={s.strip} data-shape={STRIP[(i + shift) % STRIP.length]} lang="zh">
                {signs.map((c, k) => <b key={k}>{c}</b>)}
              </span>
              {word.pinyin ? <span>{word.pinyin}</span> : null}
              {word.ru ? <small>{word.ru}</small> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Быстрый переход к теме: список длинный, листать его целиком не нужно. */
export function Jump({ items }: { items: readonly { id: string; name: string }[] }) {
  if (items.length < 2) return null;
  return (
    <nav className={`cs-chips ${s.jump}`} aria-label="Темы">
      {items.map((item) => <a key={item.id} href={`#${item.id}`}>{item.name}</a>)}
    </nav>
  );
}

/** Группа списка: заголовок темы и её плитки. */
export const groupClass = s.group;
