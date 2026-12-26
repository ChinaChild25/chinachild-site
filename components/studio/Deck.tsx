"use client";

import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import s from "./deck.module.css";

/** Дальше этого расстояния отпущенная карточка уходит вниз стопки. */
const SWIPE = 70;

/**
 * Стопка карточек: передняя открыта целиком, остальные выглядывают справа.
 * Листается стрелками, пальцем и нажатием на любую выглядывающую карточку.
 */
export default function Deck({
  label,
  items,
}: {
  label: string;
  items: readonly { key: string; style: CSSProperties; card: ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  const start = useRef<{ x: number; id: number } | null>(null);
  const moved = useRef(false);
  const count = items.length;
  const turn = (step: number) => setActive((current) => (current + step + count) % count);

  const move = (event: PointerEvent) => {
    if (start.current?.id !== event.pointerId) return;
    const distance = event.clientX - start.current.x;
    if (!moved.current && Math.abs(distance) > 8) {
      moved.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (moved.current) setDrag(distance);
  };

  const release = () => {
    if (!start.current) return;
    start.current = null;
    if (Math.abs(drag) > SWIPE) turn(drag < 0 ? 1 : -1);
    setDrag(0);
  };

  return (
    <div role="group" aria-roledescription="карусель" aria-label={label}>
      <ul
        className={s.deck}
        style={{ "--count": count, "--drag": `${drag}px` } as CSSProperties}
        data-drag={drag !== 0}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          start.current = { x: event.clientX, id: event.pointerId };
          moved.current = false;
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onClickCapture={(event) => {
          // Нажатие после перелистывания не должно открывать статью.
          if (moved.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        {items.map((item, index) => {
          const place = (index - active + count) % count;
          return (
            <li
              key={item.key}
              data-front={place === 0}
              style={{ ...item.style, "--place": place, zIndex: count - place } as CSSProperties}
              onFocus={() => setActive(index)}
              onClickCapture={(event) => {
                if (place === 0 || moved.current) return;
                event.preventDefault();
                setActive(index);
              }}
            >
              {item.card}
            </li>
          );
        })}
      </ul>
      <div className={s.controls}>
        <button type="button" aria-label="Предыдущая статья" onClick={() => turn(-1)}>
          <Arrow />
        </button>
        <button type="button" aria-label="Следующая статья" onClick={() => turn(1)}>
          <Arrow />
        </button>
        <span aria-live="polite">
          {active + 1} из {count}
        </span>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
