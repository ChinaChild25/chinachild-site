"use client";

import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./deck.module.css";

export default function Deck({ title, children, feature = false, plain = false, more = false }: {
  title: string;
  children: ReactNode;
  feature?: boolean;
  /** The feature layout without its coloured panel. */
  plain?: boolean;
  more?: boolean;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const row = list.current!;
    function update() {
      const start = row.scrollLeft < 2;
      const end = row.scrollWidth - row.clientWidth - row.scrollLeft < 2;
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
    }
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!more || !("IntersectionObserver" in window)) return;
    const row = list.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<Element, Animation[]>();
    let previous = row.scrollLeft;
    const cancel = (card: Element) => {
      animations.get(card)?.forEach(animation => animation.cancel());
      animations.delete(card);
    };
    const reset = () => animations.forEach((_, card) => cancel(card));

    // Observe the stationary grid cell. Only its contents move, so snap points stay fixed.
    const reveal = new IntersectionObserver(entries => {
      const direction = row.scrollLeft < previous ? -1 : 1;
      previous = row.scrollLeft;
      let order = 0;
      entries.sort((a, b) => direction * (a.boundingClientRect.left - b.boundingClientRect.left));
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < 0.18) {
          cancel(target);
          continue;
        }
        const link = target.firstElementChild;
        if (reduced.matches || !link || link.matches(":focus-within")) continue;
        const delay = order++ * 75;
        const parts = Array.from(link.children).map((part, i) => part.animate([
          { opacity: 0, transform: `translate3d(${direction * 36}px, 36px, 0)` },
          { opacity: 1, transform: "translate3d(0, 0, 0)" },
        ], { delay: delay + i * 65, duration: 620, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" }));
        animations.set(target, parts);
      }
    }, { threshold: 0.18 });
    Array.from(row.children).forEach(card => reveal.observe(card));
    reduced.addEventListener("change", reset);
    return () => {
      reveal.disconnect();
      reduced.removeEventListener("change", reset);
      reset();
    };
  }, [more]);

  function move(direction: number) {
    const row = list.current!;
    const step = row.children[1]?.getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    if (step) row.scrollBy({ left: direction * step });
  }

  return (
    <div data-plain={plain || undefined} className={feature ? s.feature : more ? s.more : s.deck} role="group" aria-label={title}>
      <h2>{title}</h2>
      <div className={s.track}>
        {!(edges.start && edges.end) && (
          <div className={s.controls}>
            <button type="button" aria-label="Предыдущая статья" disabled={edges.start} onClick={() => move(-1)}>
              {more ? <ArrowLeft size={28} aria-hidden /> : <ChevronLeft size={22} aria-hidden />}
            </button>
            <button type="button" aria-label="Следующая статья" disabled={edges.end} onClick={() => move(1)}>
              {more ? <ArrowRight size={28} aria-hidden /> : <ChevronRight size={22} aria-hidden />}
            </button>
          </div>
        )}
        <ul className={s.row} ref={list}>{children}</ul>
      </div>
    </div>
  );
}
