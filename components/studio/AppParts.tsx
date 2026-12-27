"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { ChoiceChips } from "./chips";
import { say } from "./voice";
import { WATER } from "./water";
import s from "./app.module.css";

const SCREENS = [
  { value: "writing", label: "Иероглифы", alt: "тренировка письма, иероглиф 水 «вода»" },
  { value: "cards", label: "Карточки", alt: "карточка слова 咖啡 «кофе»" },
  { value: "lesson", label: "Урок", alt: "видеоурок с преподавателем" },
  { value: "progress", label: "Прогресс", alt: "успеваемость по шкале HSK" },
] as const;

type ScreenName = (typeof SCREENS)[number]["value"];

/** Шапка: кнопки меняют экран телефона в руке. */
export function AppHero({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<ScreenName>("writing");
  return (
    <section>
      <div className={`cs-on ${s.hero}`}>
        <div className={s.heroText}>
          {children}
          <ChoiceChips label="Экран приложения" options={SCREENS} value={screen} onChange={setScreen} />
        </div>
        <div className={s.scene}>
          <Image
            src="/studio/app-girl.webp"
            alt="Ученица показывает приложение ChinaChild на телефоне"
            width={1480}
            height={1314}
            sizes="(max-width: 760px) 100vw, 820px"
            priority
          />
          {SCREENS.map((item) => (
            <Image
              key={item.value}
              className={s.screen}
              src={`/studio/app-${item.value}.webp`}
              alt={`Экран приложения ChinaChild: ${item.alt}`}
              width={505}
              height={1007}
              sizes="(max-width: 760px) 40vw, 280px"
              priority={item.value === "writing"}
              data-active={item.value === screen}
              aria-hidden={item.value !== screen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type Point = readonly [x: number, y: number];

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const toPath = (points: readonly Point[]) =>
  points.length ? `M${points.map((point) => point.join(" ")).join("L")}` : "";

/** Черта засчитана, если начата и закончена рядом с нужными точками и не вышла каракулей. */
function matches(drawn: readonly Point[], median: readonly Point[]) {
  const length = (line: readonly Point[]) =>
    line.slice(1).reduce((sum, point, index) => sum + distance(point, line[index]), 0);
  const ratio = length(drawn) / length(median);
  return (
    distance(drawn[0], median[0]) < 210 &&
    distance(drawn[drawn.length - 1], median[median.length - 1]) < 230 &&
    ratio > 0.45 &&
    ratio < 1.9
  );
}

/** Маленький тренажёр: 水 пишут пальцем или мышью, по порядку черт. */
export function WriteWater() {
  const [done, setDone] = useState(0);
  const [line, setLine] = useState<Point[]>([]);
  const [miss, setMiss] = useState(false);
  const board = useRef<SVGGElement>(null);
  const finished = done === WATER.length;

  const advance = () => {
    setMiss(false);
    setDone(done + 1);
    if (done + 1 === WATER.length) say("水");
  };

  const locate = (event: PointerEvent): Point => {
    const matrix = board.current?.getScreenCTM()?.inverse();
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix);
    return [Math.round(point.x), Math.round(point.y)];
  };

  const release = () => {
    if (line.length > 2) {
      if (matches(line, WATER[done].median)) advance();
      else setMiss(true);
    }
    setLine([]);
  };

  return (
    <div className={`cs-block cs-on ${s.write}`}>
      <div>
        <h3>Напишите «воду» пальцем</h3>
        <p aria-live="polite">
          {finished
            ? "Готово: 水, shuǐ, «вода». Так иероглифы запоминает рука"
            : `${miss ? "Почти, попробуйте ещё раз. " : ""}Черта ${done + 1} из ${WATER.length}: ${WATER[done].hint}`}
        </p>
        <div className="cs-actions">
          {finished ? (
            <button type="button" className="cs-btn cs-btn-s" onClick={() => setDone(0)}>
              Написать ещё раз
            </button>
          ) : (
            <button type="button" className="cs-btn cs-btn-s" onClick={advance}>
              Показать черту
            </button>
          )}
        </div>
      </div>
      <svg
        viewBox="0 0 1024 1024"
        role="img"
        aria-label="Поле для письма: иероглиф 水"
        onPointerDown={(event) => {
          if (finished) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setLine([locate(event)]);
        }}
        onPointerMove={(event) => {
          if (line.length) setLine([...line, locate(event)]);
        }}
        onPointerUp={release}
        onPointerCancel={() => setLine([])}
      >
        <path d="M512 40V984M40 512H984M100 100L924 924M924 100L100 924" className={s.grid} />
        <g ref={board} transform="translate(0 900) scale(1 -1)">
          {WATER.map((stroke, index) => (
            <path
              key={stroke.outline}
              d={stroke.outline}
              data-state={index < done ? "done" : index === done ? "next" : undefined}
            />
          ))}
          {finished ? null : (
            <circle cx={WATER[done].median[0][0]} cy={WATER[done].median[0][1]} r="20" />
          )}
          <path d={toPath(line)} className={s.ink} />
        </g>
      </svg>
    </div>
  );
}

const CARDS = [
  { hanzi: "咖啡", pinyin: "kāfēi", meaning: "кофе" },
  { hanzi: "茶", pinyin: "chá", meaning: "чай" },
  { hanzi: "水", pinyin: "shuǐ", meaning: "вода" },
] as const;

/** Карточка слова: вспомнить, открыть перевод, решить, помнишь ли. */
export function WordCard() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const card = CARDS[index];

  const next = () => {
    setOpen(false);
    setIndex((index + 1) % CARDS.length);
  };

  return (
    <div className={`cs-block cs-on ${s.card}`}>
      <div>
        <h3>Вспомните значение</h3>
        <p>Карточка возвращается в тот день, когда слово пора повторить</p>
      </div>
      <button
        type="button"
        className={s.word}
        onClick={() => {
          setOpen(true);
          say(card.hanzi);
        }}
      >
        <b lang="zh">{card.hanzi}</b>
        <span className="cs-chip" aria-live="polite">
          {open ? `${card.pinyin}, ${card.meaning}` : "Показать перевод"}
        </span>
      </button>
      <div className={s.answers} data-open={open}>
        <button type="button" onClick={next} disabled={!open}>
          Повторить
        </button>
        <button type="button" onClick={next} disabled={!open}>
          Помню
        </button>
      </div>
    </div>
  );
}
