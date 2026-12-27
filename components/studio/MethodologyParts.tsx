"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { say } from "./voice";
import s from "./methodology.module.css";

/** Линия голоса: третий тон проваливается и поднимается, первый держится ровно. */
const ATTEMPTS = [
  { who: "Вы сказали", hanzi: "马", pinyin: "mǎ", means: "лошадь", line: "M16 62C84 70 112 150 184 150S318 112 384 22" },
  { who: "Преподаватель поправил", hanzi: "妈", pinyin: "mā", means: "мама", line: "M16 40H384" },
  { who: "Вы повторили", hanzi: "妈", pinyin: "mā", means: "мама", line: "M16 58C70 34 120 40 180 40H384" },
] as const;

export function VoiceLines() {
  return (
    <ol className={s.voices}>
      {ATTEMPTS.map(({ who, hanzi, pinyin, means, line }) => (
        <li key={who}>
          <button
            type="button"
            onClick={(event) => say(hanzi, event.currentTarget)}
            aria-label={`${who}: ${pinyin}, ${means}. Послушать`}
          >
            <svg viewBox="0 0 400 172" aria-hidden="true">
              <path d={line} pathLength={1} />
            </svg>
            <span className={s.said}>
              <b lang="zh">{hanzi}</b>
              <span>
                {who}
                <em>
                  {pinyin}, {means}
                </em>
              </span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

/** Ошибка в фразе выделяется, когда блок появился на экране. */
export function MistakeBlock({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`cs-block ${s.ai}`} data-seen={seen}>
      {children}
    </section>
  );
}
