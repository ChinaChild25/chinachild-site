"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { say } from "./voice";
import s from "./hubs.module.css";

const WEEKS = [
  { weeks: "1–2", span: 2, title: "Звуки и тоны", sign: "妈", pinyin: "mā, мама" },
  { weeks: "3–6", span: 4, title: "Первые слова", sign: "茶", pinyin: "chá, чай" },
  { weeks: "7–10", span: 4, title: "Иероглифы", sign: "木", pinyin: "mù, дерево" },
  { weeks: "11–12", span: 2, title: "Пробный HSK 1", sign: "考", pinyin: "kǎo, сдавать экзамен" },
] as const;

/** Шапка «с нуля»: двенадцать недель, у каждого этапа своё слово. */
export function TwelveWeeks({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const stage = WEEKS[active];
  return (
    <section className={`cs-block cs-on ${s.weeks}`}>
      <div className={s.weeksText}>{children}</div>
      <button type="button" className={s.sign} onClick={(event) => say(stage.sign, event.currentTarget)}>
        <b lang="zh">{stage.sign}</b>
        <span className="cs-chip">{stage.pinyin}</span>
      </button>
      <div className={s.ruler} role="group" aria-label="Этапы первых двенадцати недель">
        {WEEKS.map((item, index) => (
          <button
            key={item.weeks}
            type="button"
            aria-pressed={index === active}
            style={{ "--span": item.span } as CSSProperties}
            onClick={() => {
              setActive(index);
              say(item.sign);
            }}
          >
            <small>Недели {item.weeks}</small>
            {item.title}
          </button>
        ))}
      </div>
    </section>
  );
}

const GROUP_LIMIT = 5;
const GROUP_MINIMUM = 3;

function plural(count: number, one: string, few: string, many: string) {
  const tens = count % 100;
  const units = count % 10;
  if (tens > 10 && tens < 15) return many;
  if (units === 1) return one;
  return units > 1 && units < 5 ? few : many;
}

/** Сколько групп понадобится команде: до пяти человек в каждой, поровну. */
export function TeamGroups() {
  const [people, setPeople] = useState(8);
  const solo = people < GROUP_MINIMUM;
  const groups = solo ? people : Math.ceil(people / GROUP_LIMIT);
  const sizes = Array.from(
    { length: groups },
    (_, index) => Math.floor(people / groups) + (index < people % groups ? 1 : 0),
  );
  return (
    <div className={s.team}>
      <label>
        <span>
          Учим {people} {plural(people, "сотрудника", "сотрудников", "сотрудников")}
        </span>
        <input
          type="range"
          min={1}
          max={20}
          value={people}
          style={{ "--done": (people - 1) / 19 } as CSSProperties}
          onChange={(event) => setPeople(Number(event.target.value))}
        />
      </label>
      <div className={s.groups} aria-hidden="true">
        {sizes.map((size, index) => (
          <div key={index}>
            {Array.from({ length: size }, (_, person) => (
              <i key={person} />
            ))}
          </div>
        ))}
      </div>
      <p aria-live="polite">
        {solo
          ? "Меньше трёх человек: индивидуальные занятия"
          : `${groups} ${plural(groups, "группа", "группы", "групп")}, в каждой до ${Math.max(...sizes)} человек`}
      </p>
    </div>
  );
}
