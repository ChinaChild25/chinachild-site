"use client";

import { useState, type ReactNode } from "react";
import { glue } from "./glue";
import { say } from "./voice";
import { Laptop, LaptopScreen, type ScreenName } from "./Devices";
import s from "./online.module.css";

const WORDS = [
  { hanzi: "妈", pinyin: "mā", answer: "Мама", options: ["Лошадь", "Мама", "Рис"] },
  { hanzi: "茶", pinyin: "chá", answer: "Чай", options: ["Чай", "Суп", "Чашка"] },
  { hanzi: "咖啡", pinyin: "kāfēi", answer: "Кофе", options: ["Кафе", "Сахар", "Кофе"] },
] as const;

/** Три слова, которые новичок узнаёт на слух: урок начинается прямо на первом экране. */
export function FirstWords() {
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
    <div className={s.lesson}>
      <p>
        Слово {step + 1} из {WORDS.length}. Послушайте и угадайте
      </p>
      <button type="button" className={s.word} onClick={() => say(word.hanzi)}>
        <b lang="zh">{word.hanzi}</b>
        <span>{word.pinyin}, послушать</span>
      </button>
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
      <p className={s.reply} aria-live="polite">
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
  );
}

export type Screen = {
  title: string;
  text: ReactNode;
  screen: ScreenName;
  alt: string;
};

/** Возможности платформы: выбранный пункт показывает свой экран кабинета. */
export function Screens({ items, color }: { items: readonly Screen[]; color: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className={s.screens}>
      <ul>
        {items.map((item, index) => (
          <li key={item.title} data-active={index === active}>
            <h3>
              <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                {item.title}
              </button>
            </h3>
            <p>{glue(item.text)}</p>
          </li>
        ))}
      </ul>
      <div className={s.stage} style={{ background: color }}>
        <Laptop sizes="(max-width: 760px) 92vw, 780px">
          {items.map((item, index) => (
            <LaptopScreen
              key={item.title}
              screen={item.screen}
              alt={item.alt}
              data-active={index === active}
              aria-hidden={index !== active}
              sizes="(max-width: 760px) 80vw, 680px"
            />
          ))}
        </Laptop>
      </div>
    </div>
  );
}
