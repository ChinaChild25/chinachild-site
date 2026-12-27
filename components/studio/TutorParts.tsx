"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { ChoiceChips } from "./chips";
import s from "./tutor.module.css";

const MINUTES = Array.from({ length: 60 }, (_, index) => index);

/** 60 минут урока кружками: сколько из них преподаватель занят одним учеником. */
export function MinuteDots({ single }: { single: boolean }) {
  const mine = single ? 60 : 12;
  return (
    <>
      <div className={s.dots} aria-hidden="true">
        {MINUTES.map((minute) => (
          <i key={minute} data-mine={minute < mine} style={{ "--i": minute } as CSSProperties} />
        ))}
      </div>
      <p aria-live="polite">
        {single
          ? "Все 60 минут преподаватель занят только вами"
          : "Около 12 минут из 60, если делить время поровну. Остальное — диалоги с группой"}
      </p>
    </>
  );
}

/** Час урока точками: сколько минут достаётся одному ученику. */
export function LessonMinutes({ children }: { children: ReactNode }) {
  const [format, setFormat] = useState<"single" | "group">("single");
  return (
    <section className={`cs-block ${s.minutes}`}>
      <div>
        {children}
        <ChoiceChips
          label="Формат занятия"
          options={[
            { value: "single", label: "Один на один" },
            { value: "group", label: "Группа из 5" },
          ]}
          value={format}
          onChange={setFormat}
        />
      </div>
      <div className={s.hour}>
        <MinuteDots single={format === "single"} />
      </div>
    </section>
  );
}
