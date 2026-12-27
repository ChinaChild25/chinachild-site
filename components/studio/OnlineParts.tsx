"use client";

import { useState, type ReactNode } from "react";
import { say } from "./voice";
import s from "./online.module.css";

const MA = { hanzi: "妈", pinyin: "mā", ru: "Мама" };
const TEA = { hanzi: "茶", pinyin: "chá", ru: "Чай" };
const COFFEE = { hanzi: "咖啡", pinyin: "kāfēi", ru: "Кофе" };
const WATER = { hanzi: "水", pinyin: "shuǐ", ru: "Вода" };

/** Первое слово сравнивается с тем же слогом в других тонах: каждый вариант звучит по-своему. */
const WORDS = [
  {
    ...MA,
    options: [
      { hanzi: "马", pinyin: "mǎ", ru: "Лошадь" },
      MA,
      { hanzi: "麻", pinyin: "má", ru: "Конопля" },
      { hanzi: "骂", pinyin: "mà", ru: "Ругать" },
    ],
  },
  { ...TEA, options: [TEA, WATER, { hanzi: "火", pinyin: "huǒ", ru: "Огонь" }] },
  { ...COFFEE, options: [WATER, TEA, COFFEE] },
];

/** Три слова, которые новичок узнаёт на слух: слово в круге, варианты под рассказом. */
export function FirstWords({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const word = WORDS[step];
  const choice = word.options.find((option) => option.hanzi === picked);
  const right = picked === word.hanzi;
  const last = step === WORDS.length - 1;

  const next = () => {
    const following = last ? 0 : step + 1;
    setStep(following);
    setPicked(null);
    say(WORDS[following].hanzi);
  };

  return (
    <section className={s.lesson}>
      <div>{children}</div>
      <button type="button" className={s.word} data-answer={picked === null ? undefined : right} onClick={(event) => say(word.hanzi, event.currentTarget)}>
        <b lang="zh">{word.hanzi}</b>
        <span className="cs-chip">{word.pinyin}, послушать</span>
      </button>
      <div className={s.guess}>
        <h3>
          Слово {step + 1} из {WORDS.length}. Послушайте и угадайте
        </h3>
        <div className="cs-chips" role="group" aria-label="Что значит это слово">
          {word.options.map((option) => (
            <button
              key={option.hanzi}
              type="button"
              aria-pressed={option.hanzi === picked}
              onClick={() => {
                setPicked(option.hanzi);
                say(option.hanzi);
              }}
            >
              {option.ru}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {picked === null ? "Подсказка: звучит почти по-русски" : null}
          {choice && !right ? (
            <>
              Это <span lang="zh">{choice.hanzi}</span> {choice.pinyin}. Нажмите на круг и сравните
            </>
          ) : null}
          {right ? (
            <>
              {last ? "Верно. Три китайских слова вы уже узнаёте. " : "Верно. "}
              <button type="button" className="cs-btn cs-btn-s" onClick={next}>
                {last ? "Ещё раз" : "Следующее слово"}
              </button>
            </>
          ) : null}
        </p>
      </div>
    </section>
  );
}
