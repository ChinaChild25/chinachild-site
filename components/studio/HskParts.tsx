"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { glue } from "./glue";
import { ChoiceChips } from "./chips";
import s from "./hsk.module.css";

export type HskRow = {
  level: string;
  words: string;
  hanzi: string;
  cefr: string;
  hours: string;
  pass: string;
  goal: string;
  outcome: string;
  href: string;
};

const HEIGHTS = ["20%", "28%", "40%", "55%", "76%", "100%"];

/** Шапка: столбики уровней поверх снимка, под ними — цифры выбранного уровня. */
export function HskHero({ rows, children }: { rows: HskRow[]; children: ReactNode }) {
  const [active, setActive] = useState(3);
  return (
    <section className={s.heroWrap}>
      <div className={`cs-block cs-on ${s.hero}`}>
        {children}
        <div className={s.levels} role="group" aria-label="Уровень HSK">
          {rows.map((row, index) => (
            <button
              key={row.level}
              type="button"
              aria-pressed={index === active}
              aria-label={`${row.level}, ${row.words} слов`}
              style={{ "--h": HEIGHTS[index], "--i": index + 1 } as CSSProperties}
              onClick={() => setActive(index)}
            >
              <b>{index + 1}</b>
              <span>{row.words} слов</span>
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {rows.map((row, index) => (
          <div key={row.level} className={`cs-block ${s.info}`} hidden={index !== active}>
            <div>
              <small>
                {row.level}, уровень {row.cefr}
              </small>
              <h3>{row.outcome}</h3>
              <Link href={row.href} className="cs-btn cs-btn-g">
                Подробнее про {row.level}
              </Link>
            </div>
            <div>
              <small>Слова</small>
              <b>{Number(row.words).toLocaleString("ru")}</b>
            </div>
            <div>
              <small>Иероглифы</small>
              <b>{Number(row.hanzi).toLocaleString("ru")}</b>
            </div>
            <div>
              <small>Объём</small>
              <b>{row.hours}</b>
            </div>
            <div>
              <small>Проходной балл</small>
              <b>{row.pass}</b>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HskGoal({
  title,
  note,
  goals,
}: {
  title: string;
  note: string;
  goals: { goal: string; level: string; text: string }[];
}) {
  const [active, setActive] = useState(2);
  const [from, to = from] = goals[active].level.split("–").map(Number);
  return (
    <section className={`cs-block cs-on ${s.goal}`}>
      <div>
        <h2>{title}</h2>
        <ChoiceChips
          label="Ваша цель"
          options={goals.map((item, index) => ({ value: String(index), label: item.goal }))}
          value={String(active)}
          onChange={(value) => setActive(Number(value))}
        />
      </div>
      <div>
        <div className={s.goalText} aria-live="polite">
          {goals.map((item, index) => (
            <p key={item.goal} className="cs-lead" hidden={index !== active}>
              {glue(item.text)}
            </p>
          ))}
        </div>
        <p className={s.goalNote}>{note}</p>
      </div>
      <div className={s.scale} aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((level) => (
          <span key={level} data-on={level >= from && level <= to}>
            {level}
          </span>
        ))}
      </div>
    </section>
  );
}
