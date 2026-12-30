"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./AppShowcase.module.css";

export type AppShowcaseSlide = {
  title: string;
  body: string;
  image: string;
  alt: string;
  /** Цвет свечения за телефонами. */
  tone: "violet" | "lime" | "sky" | "peach";
};

/** Положение слайда на кольце: дальний край ленты показывается с другой стороны. */
function wrapOffset(offset: number, count: number) {
  if (offset > count / 2) return offset - count;
  if (offset < -count / 2) return offset + count;
  return offset;
}

function slideVars(offset: number, count: number) {
  const wrapped = wrapOffset(offset, count);
  const clamped = Math.max(-2, Math.min(2, wrapped));
  return {
    "--p": clamped.toFixed(3),
    "--a": Math.abs(clamped).toFixed(3),
    "--shift": String(Math.round(wrapped - offset)),
  };
}

/**
 * Сцена с телефонами. Листание — нативный горизонтальный скролл со snap,
 * поэтому свайп и тачпад работают без обработчиков; скрипт только
 * поворачивает телефоны по положению скролла и подсвечивает пункт списка.
 * У первого и последнего слайда соседи берутся с другого конца ленты,
 * поэтому сбоку не бывает пусто, а каждый телефон существует один раз.
 */
export default function AppShowcase({
  title,
  slides,
}: {
  title: string;
  slides: AppShowcaseSlide[];
}) {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<number | null>(null);
  const settleRef = useRef<number | undefined>(undefined);
  const dragRef = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetRef.current = index;
    setActive(index);
    track.scrollTo({
      left: slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const items = Array.from(track.children) as HTMLElement[];
      const step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 1;
      const center = track.scrollLeft + track.clientWidth / 2;
      const offsets = items.map((item) => (item.offsetLeft + item.offsetWidth / 2 - center) / step);
      let nearest = 0;
      offsets.forEach((offset, index) => {
        for (const [name, value] of Object.entries(slideVars(offset, items.length))) {
          items[index].style.setProperty(name, value);
        }
        if (Math.abs(offset) < Math.abs(offsets[nearest])) nearest = index;
      });
      // При переходе по списку промежуточные слайды не подсвечиваем.
      if (targetRef.current === null) setActive(nearest);
      else if (Math.abs(offsets[targetRef.current]) < 0.02) targetRef.current = null;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const release = () => {
      targetRef.current = null;
    };

    update();
    track.addEventListener("scroll", schedule, { passive: true });
    track.addEventListener("wheel", release, { passive: true });
    track.addEventListener("touchstart", release, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(track);
    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        stage.dataset.entered = "true";
        enter.disconnect();
      },
      { threshold: 0.2 },
    );
    stage.dataset.entered = "false";
    enter.observe(stage);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", schedule);
      track.removeEventListener("wheel", release);
      track.removeEventListener("touchstart", release);
      resize.disconnect();
      enter.disconnect();
    };
  }, []);

  // Мышью сцену можно тянуть, как пальцем; без нажатия телефон слегка следует за курсором.
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || event.pointerType !== "mouse") return;
    const drag = dragRef.current;
    if (drag) {
      const delta = event.clientX - drag.x;
      if (!drag.moved && Math.abs(delta) > 6) {
        drag.moved = true;
        window.clearTimeout(settleRef.current);
        targetRef.current = null;
        track.setPointerCapture(event.pointerId);
        track.dataset.dragging = "true";
      }
      if (drag.moved) track.scrollLeft = drag.left - delta;
      return;
    }
    const rect = track.getBoundingClientRect();
    track.style.setProperty("--tx", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    track.style.setProperty("--ty", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag) return;
    dragRef.current = null;
    if (!drag.moved) return;
    const delta = event.clientX - drag.x;
    const [first, second] = Array.from(track.children) as HTMLElement[];
    const raw = track.scrollLeft / (second.offsetLeft - first.offsetLeft);
    // Короткого рывка достаточно, чтобы перелистнуть.
    const next = Math.abs(delta) > 40 ? (delta < 0 ? Math.ceil(raw) : Math.floor(raw)) : Math.round(raw);
    goTo(Math.max(0, Math.min(slides.length - 1, next)));
    settleRef.current = window.setTimeout(() => {
      delete track.dataset.dragging;
    }, 450);
  };

  const last = slides.length - 1;

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      data-tone={slides[active]?.tone}
      role="region"
      aria-label={title}
    >
      <h2 className={`section-title ${styles.title}`}>{title}</h2>
      <div className={styles.glow} aria-hidden />

      <div
        ref={trackRef}
        className={styles.track}
        data-floating-cta-suppress="true"
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          dragRef.current = {
            x: event.clientX,
            left: event.currentTarget.scrollLeft,
            moved: false,
          };
        }}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(event) => {
          if (!dragRef.current?.moved) dragRef.current = null;
          event.currentTarget.style.setProperty("--tx", "0");
          event.currentTarget.style.setProperty("--ty", "0");
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={styles.slide}
            style={slideVars(index, slides.length) as React.CSSProperties}
            onClick={() => {
              if (index !== active) goTo(index);
            }}
          >
            <div className={styles.turn}>
              <div className={styles.tilt}>
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  width={600}
                  height={1205}
                  sizes="(max-width: 1023px) 220px, 270px"
                  className={styles.phone}
                  draggable={false}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.copy}>
        <ul className={styles.list}>
          {slides.map((slide, index) => (
            <li key={slide.title} className={styles.item} data-active={index === active}>
              <h3>
                <button
                  type="button"
                  className={styles.itemButton}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                >
                  {slide.title}
                </button>
              </h3>
              <div className={styles.itemBody}>
                <p>{slide.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Предыдущий экран"
            onClick={() => goTo(active === 0 ? last : active - 1)}
          >
            <ChevronLeft aria-hidden size={22} />
          </button>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Следующий экран"
            onClick={() => goTo(active === last ? 0 : active + 1)}
          >
            <ChevronRight aria-hidden size={22} />
          </button>
          <span className={styles.dots} aria-hidden>
            {slides.map((slide, index) => (
              <span key={slide.title} data-active={index === active} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
