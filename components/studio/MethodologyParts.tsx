"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChoiceChips } from "./chips";
import s from "./methodology.module.css";

const SAID = [
  { value: "said", label: "Как сказал ученик" },
  { value: "fixed", label: "Как поправил преподаватель" },
] as const;

/**
 * Фраза собрана из фигур. Русский порядок слов рассыпается, после правки 见面
 * перелетает в конец, половинки сходятся, а между словами встаёт 跟.
 */
export function Phrase() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"said" | "fixed">("said");

  useEffect(() => {
    if (!ref.current) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => setState("fixed"), 1300);
      },
      { threshold: 0.75 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const fixed = state === "fixed";
  return (
    <div className={s.scene} data-state={state}>
      <div className={s.stage} ref={ref}>
        <div className={s.words} role="img" aria-label={fixed ? "我跟朋友见面" : "我见面朋友"}>
          <div className={`${s.word} ${s.me}`}>
            <b lang="zh">我</b>
            <small>wǒ, я</small>
          </div>
          <div className={`${s.word} ${s.friend}`}>
            <b lang="zh">朋</b>
            <b lang="zh">友</b>
            <small>péngyou, друг</small>
          </div>
          <div className={`${s.word} ${s.meet}`}>
            <div>
              <b lang="zh">见</b>
              <b lang="zh">面</b>
            </div>
            <small>jiànmiàn, встречаться</small>
          </div>
          <div className={`${s.word} ${s.with}`}>
            <b lang="zh">跟</b>
            <small>gēn, с</small>
          </div>
        </div>
      </div>
      <div className={s.under}>
        <ChoiceChips options={SAID} value={state} onChange={setState} label="Фраза до и после правки" />
        <p aria-live="polite">
          {fixed
            ? "По-китайски сначала «с другом», а встреча в конце. Теперь повторите вслух сами."
            : "Слова верные, а порядок русский: «я встречаюсь с другом»."}
        </p>
      </div>
    </div>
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
