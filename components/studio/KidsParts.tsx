"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { glue } from "./glue";
import { say } from "./voice";
import s from "./kids.module.css";

/** 玩 рассыпается по нажатию и собирается обратно. Сами черты приходят с сервера. */
export function Toy({ children }: { children: ReactNode }) {
  const [scattered, setScattered] = useState(false);
  return (
    <button
      type="button"
      className={s.toy}
      data-scattered={scattered}
      aria-label="Рассыпать и собрать иероглиф 玩, играть"
      onClick={() => {
        if (scattered) say("玩");
        setScattered(!scattered);
      }}
    >
      {children}
      <small>
        <b>wán</b>, играть. Нажмите, чтобы {scattered ? "собрать" : "рассыпать"}
      </small>
    </button>
  );
}

export function AgeTabs({
  title,
  lead,
  tabs,
}: {
  title: string;
  lead: string;
  tabs: { label: string; panel: ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className={`cs-block cs-on ${s.ages}`} data-a={active}>
      <div className={s.agesHead}>
        <h2>{title}</h2>
        <p>{glue(lead)}</p>
      </div>
      <div className={s.tabs} role="tablist" aria-label="Возраст" onKeyDown={onKeyDown}>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`age-tab-${index}`}
            aria-controls={`age-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          className={s.panel}
          role="tabpanel"
          id={`age-panel-${index}`}
          aria-labelledby={`age-tab-${index}`}
          hidden={index !== active}
        >
          {tab.panel}
        </div>
      ))}
    </section>
  );
}

const GUESSES = [
  { hanzi: "火", reply: "Это огонь, huǒ. А гора?", right: false },
  { hanzi: "山", reply: "Верно! Гора, shān", right: true },
  { hanzi: "木", reply: "Это дерево, mù. А гора?", right: false },
];

export function MountainGame() {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className={s.game}>
      <p aria-live="polite">{picked === null ? "Где здесь гора?" : GUESSES[picked].reply}</p>
      {GUESSES.map((guess, index) => (
        <button
          key={guess.hanzi}
          type="button"
          lang="zh"
          className={index === picked ? (guess.right ? s.yes : s.no) : undefined}
          onClick={() => {
            setPicked(index);
            say(guess.hanzi);
          }}
        >
          {guess.hanzi}
        </button>
      ))}
    </div>
  );
}
