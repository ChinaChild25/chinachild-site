"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import MobileComparison from "./MobileComparison";
import { TrialButton } from "./TrialButton";
import { MinuteDots } from "./TutorParts";
import s from "./compare.module.css";

/** 0 — индивидуально, 1 — мини-группа. */
type Format = 0 | 1;

const FormatContext = createContext<{ format: Format; setFormat: (format: Format) => void } | null>(null);

function useFormat() {
  const value = useContext(FormatContext);
  if (!value) throw new Error("FormatProvider is missing");
  return value;
}

/** Выбранный формат общий для первого экрана, подсказки и таблицы. */
export function FormatProvider({ children }: { children: ReactNode }) {
  const [format, setFormat] = useState<Format>(0);
  return <FormatContext.Provider value={{ format, setFormat }}>{children}</FormatContext.Provider>;
}

const NAMES = ["Индивидуально", "Мини-группа"] as const;

export function FormatHero({
  prices,
  children,
}: {
  prices: readonly [string, string];
  children: ReactNode;
}) {
  const { format, setFormat } = useFormat();
  return (
    <section className={`cs-block cs-on ${s.hero}`} data-format={format}>
      <div className={s.heroText}>
        {children}
        <div className={s.switch} role="group" aria-label="Формат занятий">
          {NAMES.map((name, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === format}
              onClick={() => setFormat(index as Format)}
            >
              {name}
            </button>
          ))}
        </div>
        <TrialButton source="compare-formats-hero" />
      </div>
      <div className={s.hour}>
        <MinuteDots single={format === 0} />
        <b aria-live="polite">{prices[format]}</b>
      </div>
    </section>
  );
}

const WISHES: readonly { label: string; format: Format }[] = [
  { label: "Свой темп", format: 0 },
  { label: "Цена ниже", format: 1 },
  { label: "Гибкое расписание", format: 0 },
  { label: "Диалоги с другими", format: 1 },
  { label: "Поддержка группы", format: 1 },
  { label: "Разбор каждой ошибки", format: 0 },
  { label: "Экзамен к сроку", format: 0 },
];

export function FormatQuiz({ prices }: { prices: readonly [string, string] }) {
  const { setFormat } = useFormat();
  const [picked, setPicked] = useState<readonly string[]>([WISHES[0].label]);
  const group = WISHES.filter((wish) => wish.format && picked.includes(wish.label)).length;
  const single = picked.length - group;
  const result = single === group ? "both" : group > single ? "group" : "single";

  const answers = {
    single: {
      title: "Индивидуально",
      text: `${prices[0]}. Преподаватель подстраивается под ваш темп, расписание и срок.`,
      hanzi: "人",
    },
    group: {
      title: "Мини-группа",
      text: `${prices[1]}, до 5 человек. Живые диалоги, фиксированное расписание и поддержка соучеников.`,
      hanzi: "众",
    },
    both: {
      title: "Начните с пробного",
      text: "Вам важны стороны обоих форматов. На бесплатном уроке преподаватель посмотрит ваш темп и предложит формат.",
      hanzi: "学",
    },
  } as const;
  const answer = answers[result];

  const toggle = (label: string) => {
    const next = picked.includes(label) ? picked.filter((item) => item !== label) : [...picked, label];
    setPicked(next);
    const nextGroup = WISHES.filter((wish) => wish.format && next.includes(wish.label)).length;
    if (nextGroup * 2 !== next.length) setFormat(nextGroup * 2 > next.length ? 1 : 0);
  };

  return (
    <section className={s.quiz}>
      <div className={s.question}>
        <h2>Что для вас важнее?</h2>
        <p className="cs-lead">Отметьте одно или несколько</p>
        <div className="cs-chips" role="group" aria-label="Что важно в занятиях">
          {WISHES.map(({ label }) => (
            <button key={label} type="button" aria-pressed={picked.includes(label)} onClick={() => toggle(label)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={s.answer} data-result={result} aria-live="polite">
        <b lang="zh" aria-hidden="true">
          {answer.hanzi}
        </b>
        <h3>{answer.title}</h3>
        <p>{picked.length ? answer.text : "Отметьте, что важно, и мы подскажем формат."}</p>
        <TrialButton source="compare-formats-quiz" light>
          Попробовать бесплатно
        </TrialButton>
      </div>
    </section>
  );
}

export type CompareRow = {
  feature: string;
  values: readonly [individual: string, group: string];
};

export function FormatTable({ title, rows }: { title: string; rows: readonly CompareRow[] }) {
  const { format } = useFormat();
  const cell = (index: number) => (index === format ? s.selected : undefined);
  return (
    <section className={s.table}>
      <div className="cs-head">
        <h2>{title}</h2>
      </div>
      <MobileComparison names={NAMES} rows={rows} selected={format} />
      <table className="cs-formats" data-format={format}>
        <thead>
          <tr>
            <th scope="col">
              <span className="cs-vh">Параметр</span>
            </th>
            {NAMES.map((name, index) => (
              <th key={name} scope="col" className={cell(index)}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature}>
              <th scope="row">{row.feature}</th>
              {row.values.map((value, index) => (
                <td key={NAMES[index]} className={cell(index)}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
