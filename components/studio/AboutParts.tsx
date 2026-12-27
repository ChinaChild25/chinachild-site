"use client";

import { useEffect, useRef, useState } from "react";
import s from "./about.module.css";

const THINGS = [
  { name: "Ссылка на урок", before: "потерялась в почте" },
  { name: "Домашка", before: "лежит в одном чате" },
  { name: "Преподаватель", before: "пишет в другом" },
  { name: "Конспект", before: "остался в третьем" },
] as const;

/** Разбросанные по чатам вещи собираются в один кабинет, когда блок виден. */
export function OneCabinet() {
  const [together, setTogether] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => setTogether(true), 1100);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className={s.cabinet} data-together={together} ref={ref}>
      <ul>
        {THINGS.map((thing) => (
          <li key={thing.name}>
            {thing.name}
            <span>{together ? "в кабинете" : thing.before}</span>
          </li>
        ))}
      </ul>
      <button type="button" className="cs-btn cs-btn-s" onClick={() => setTogether((value) => !value)}>
        {together ? "Показать, как бывает обычно" : "Собрать в один кабинет"}
      </button>
    </div>
  );
}
