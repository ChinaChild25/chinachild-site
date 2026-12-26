"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./methodology.module.css";

/**
 * 学 пишется черта за чертой, пока читатель идёт по разделам. Сколько черт
 * готово к разделу, сказано в data-n самого раздела.
 */
export function StrokeStory({ hanzi, children }: { hanzi: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const strokes = [...root.querySelectorAll<SVGPathElement>(".cs-stroke")];
    const chapters = [...root.querySelectorAll<HTMLElement>("article[data-n]")];
    let shown = 0;

    const draw = (count: number) => {
      strokes.forEach((stroke, index) => {
        stroke.style.transitionDelay = index < count ? `${Math.max(0, index - shown) * 0.3}s` : "0s";
        stroke.style.strokeDashoffset = index < count ? "0" : "";
      });
      shown = count;
    };
    // Раздел считается начатым, когда его верх поднялся выше 62% экрана.
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.62;
        const current = chapters.filter((item) => item.getBoundingClientRect().top < line).at(-1);
        const count = Number(current?.dataset.n ?? 0);
        if (count !== shown) draw(count);
      },
      { rootMargin: "0px 0px -38% 0px" },
    );
    chapters.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`cs-block ${s.strokes}`}>
      <div className={s.sheet}>{hanzi}</div>
      <div>{children}</div>
    </section>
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
