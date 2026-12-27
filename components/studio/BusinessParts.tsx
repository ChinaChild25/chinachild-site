"use client";

import { useState, type ReactNode } from "react";
import { ChoiceChips } from "./chips";
import { say } from "./voice";
import s from "./business.module.css";

type Entry = { hanzi: string; pinyin: string; ru: string };

/** Переписка с поставщиком: сообщение раскрывает чтение и перевод и звучит. */
export function SupplierChat({ messages }: { messages: Entry[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className={s.chat}>
      {messages.map((message, index) => (
        <button
          key={message.hanzi}
          type="button"
          aria-expanded={index === active}
          className={index === active ? s.on : undefined}
          onClick={() => {
            setActive(index);
            say(message.hanzi);
          }}
        >
          <b lang="zh">{message.hanzi}</b>
          <span>
            <i>
              {message.pinyin} {message.ru}
            </i>
          </span>
        </button>
      ))}
      <p>Сообщения поставщику. Нажмите, чтобы понять и услышать</p>
    </div>
  );
}

export function TradeWords({ title, words }: { title: ReactNode; words: Entry[] }) {
  const [language, setLanguage] = useState<"ru" | "zh">("ru");
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className={`cs-block cs-on ${s.words}`} data-l={language}>
      <div className={s.top}>
        <h2>{title}</h2>
        <ChoiceChips
          label="Язык списка"
          options={[
            { value: "ru", label: "По-русски" },
            { value: "zh", label: "По-китайски" },
          ]}
          value={language}
          onChange={(value) => {
            setLanguage(value);
            setOpen(null);
          }}
        />
      </div>
      <div className={s.wordList}>
        {words.map((word) => (
          <button
            key={word.hanzi}
            type="button"
            aria-expanded={word.hanzi === open}
            onClick={() => {
              setOpen(word.hanzi);
              say(word.hanzi);
            }}
          >
            <i>{word.ru}</i>
            <b lang="zh">{word.hanzi}</b>
            <small>{word.pinyin}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
