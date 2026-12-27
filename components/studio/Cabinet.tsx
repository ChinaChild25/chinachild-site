"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import s from "./cabinet.module.css";

/** Экраны приложения в перспективе телефона с неонового снимка. */
const SCREENS = {
  chat: "Переписка с преподавателем",
  lesson: "Видеоурок с преподавателем",
  writing: "Тренировка письма иероглифа 水",
  schedule: "Расписание занятий",
  progress: "Успеваемость: грамматика и уровень речи",
} as const;

export type CabinetItem = { title: string; body: string; screen: keyof typeof SCREENS };

/** Пять переключателей и телефон: пункт раскрывает свой текст и меняет экран в руке. */
export default function Cabinet({
  title,
  lead,
  action,
  items,
}: {
  title: ReactNode;
  lead: ReactNode;
  action: ReactNode;
  items: readonly CabinetItem[];
}) {
  const [[active, previous], setActive] = useState([0, -1]);

  return (
    <section className={`cs-block ${s.cabinet}`}>
      <div className={s.head}>
        <h2>{title}</h2>
        <p>{lead}</p>
        {action}
      </div>
      <div className={s.phone} aria-live="polite">
        <Image
          src="/studio/mockups/phone-3d-hand-progress.webp"
          alt="Телефон с приложением ChinaChild в руке ученика"
          width={2000}
          height={1500}
          sizes="(max-width: 760px) 640px, 1200px"
        />
        {items.map(({ screen }, index) => (
          <Image
            key={screen}
            src={`/studio/mockups/neon-${screen}.webp`}
            alt={SCREENS[screen]}
            data-state={index === active ? "on" : index === previous ? "was" : undefined}
            width={976}
            height={1792}
            sizes="(max-width: 760px) 160px, 300px"
          />
        ))}
      </div>
      <ol className={s.items}>
        {items.map((item, index) => (
          <li key={item.title} data-on={index === active}>
            <h3>
              <button
                type="button"
                aria-expanded={index === active}
                aria-controls={`cabinet-${item.screen}`}
                onClick={() => index !== active && setActive([index, active])}
              >
                {item.title}
              </button>
            </h3>
            <div id={`cabinet-${item.screen}`}>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
