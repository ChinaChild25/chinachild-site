"use client";

import { useState, type ReactNode } from "react";
import { say } from "./voice";
import s from "./online.module.css";

const WORDS = [
  { hanzi: "妈", pinyin: "mā", answer: "Мама", options: ["Лошадь", "Мама", "Рис"] },
  { hanzi: "茶", pinyin: "chá", answer: "Чай", options: ["Чай", "Суп", "Чашка"] },
  { hanzi: "咖啡", pinyin: "kāfēi", answer: "Кофе", options: ["Кафе", "Сахар", "Кофе"] },
] as const;

/** Три слова, которые новичок узнаёт на слух: слово в круге, варианты под рассказом. */
export function FirstWords({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const word = WORDS[step];
  const right = picked === word.answer;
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
      <button type="button" className={s.word} onClick={() => say(word.hanzi)}>
        <b lang="zh">{word.hanzi}</b>
        <span>{word.pinyin}, послушать</span>
      </button>
      <div className={s.guess}>
        <h3>
          Слово {step + 1} из {WORDS.length}. Послушайте и угадайте
        </h3>
        <div className="cs-chips" role="group" aria-label="Что значит это слово">
          {word.options.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === picked}
              onClick={() => {
                setPicked(option);
                say(word.hanzi);
              }}
            >
              {option}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {picked === null ? "Подсказка: звучит почти по-русски" : null}
          {picked !== null && !right ? "Не совсем. Послушайте ещё раз" : null}
          {right ? (
            <>
              {last ? "Верно. Три китайских слова вы уже узнаёте. " : "Верно. "}
              <button type="button" onClick={next}>
                {last ? "Ещё раз" : "Следующее слово"}
              </button>
            </>
          ) : null}
        </p>
      </div>
    </section>
  );
}
