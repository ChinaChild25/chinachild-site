"use client";

import { useState } from "react";
import { glue } from "./glue";
import { ChoiceChips } from "./chips";
import { say } from "./voice";
import s from "./adults.module.css";

export type PhraseWord = { hanzi: string; pinyin: string; ru: string };

/** Фраза целиком: слово звучит по нажатию, вместо перевода появляется чтение. */
export function PhraseWords({ words }: { words: PhraseWord[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className={s.phrase}>
      {words.map((word, index) => (
        <button
          key={word.hanzi}
          type="button"
          className={index === active ? s.on : undefined}
          onClick={() => {
            setActive(index);
            say(word.hanzi);
          }}
        >
          <b lang="zh">{word.hanzi}</b>
          <span>{index === active ? word.pinyin : word.ru}</span>
        </button>
      ))}
    </div>
  );
}

const DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export function Week({ title, lead }: { title: string; lead: string }) {
  const [lessons, setLessons] = useState<"1" | "2">("2");
  return (
    <section className={`cs-block cs-on ${s.week}`}>
      <div className={s.weekText}>
        <h2>{title}</h2>
        <p className="cs-lead">{glue(lead)}</p>
        <ChoiceChips
          label="Занятий в неделю"
          options={[
            { value: "1", label: "1 занятие" },
            { value: "2", label: "2 занятия" },
          ]}
          value={lessons}
          onChange={setLessons}
        />
      </div>
      <div className={s.bars} aria-hidden="true">
        {DAYS.map((day, index) => (
          <div key={day} className={index === 1 || (lessons === "2" && index === 5) ? s.lesson : undefined}>
            <i />
            {day}
          </div>
        ))}
      </div>
    </section>
  );
}
