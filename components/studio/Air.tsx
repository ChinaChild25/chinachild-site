"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const LIFT: Keyframe[] = [
  { opacity: 0, translate: "0 22px" },
  { opacity: 1, translate: "0 0" },
];

/** Что всплывает: цветная плита целиком, в остальных разделах заголовок и карточки по одной. */
function pieces(section: Element): Element[] {
  if (section.matches(".cs-block")) return [section];
  return [...section.children].flatMap((child) =>
    child.matches("ul, ol, .cs-team") &&
    child.children.length > 1 &&
    child.children.length < 9 &&
    // Лента, которую листают вбок, появляется целиком: иначе карточки проявлялись бы под пальцем.
    child.scrollWidth <= child.clientWidth + 1
      ? [...child.children]
      : [child],
  );
}

/**
 * Лёгкое появление при прокрутке. Прячется только то, что ещё ниже экрана, поэтому
 * первый экран не мигает, а без скриптов страница видна целиком.
 */
export default function Air() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = new Map<Element, Animation>();

    const show = (element: Element, delay: number) => {
      const animation = waiting.get(element);
      if (!animation) return;
      waiting.delete(element);
      observer.unobserve(element);
      animation.effect?.updateTiming({ delay });
      animation.play();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((entry) => entry.isIntersecting);
        seen.forEach((entry, order) => show(entry.target, Math.min(order, 5) * 70));
        // Быстрая прокрутка проскакивает блоки: выше экрана ничего не остаётся скрытым.
        if (seen.length > 0) {
          for (const element of [...waiting.keys()]) {
            if (element.getBoundingClientRect().bottom < 0) show(element, 0);
          }
        }
      },
      { rootMargin: "0px 0px -7% 0px" },
    );

    for (const section of document.querySelectorAll(".cs > section")) {
      for (const piece of pieces(section)) {
        if (piece.getBoundingClientRect().top < innerHeight) continue;
        // У блока уже есть своё движение: второе поверх него не нужно.
        if (piece.getAnimations().length > 0 || getComputedStyle(piece).translate !== "none") continue;
        const animation = piece.animate(LIFT, {
          duration: 900,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        });
        animation.pause();
        waiting.set(piece, animation);
        observer.observe(piece);
      }
    }

    // На печать и в PDF страница уходит целиком.
    const showAll = () => [...waiting.keys()].forEach((element) => show(element, 0));
    addEventListener("beforeprint", showAll);
    return () => {
      removeEventListener("beforeprint", showAll);
      observer.disconnect();
      waiting.forEach((animation) => animation.cancel());
    };
  }, [path]);

  return null;
}
