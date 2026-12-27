"use client";

import { useEffect } from "react";

/** Пружина с затуханием 0,72: высота на миг перерастает нужную на 4% и садится на место. */
const SPRING =
  "linear(0, 0.042 4%, 0.149 8%, 0.291 12%, 0.606 20%, 0.746 24%, 0.861 28%, 0.946 32%, 1.002 36%, 1.034 41%, 1.038 46%, 1.028 52%, 1.013 59%, 1.003 67%, 0.999 76%, 1)";
const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";

const running = new WeakMap<HTMLDetailsElement, Animation>();

function move(details: HTMLDetailsElement, open: boolean) {
  const from = details.offsetHeight;
  running.get(details)?.cancel();
  details.open = open;
  const to = details.offsetHeight;
  // Закрывается: текст остаётся на странице, пока высота не дойдёт до конца.
  details.open = true;
  details.toggleAttribute("data-closing", !open);
  details.style.overflow = "clip";

  const height = details.animate(
    { height: [`${from}px`, `${to}px`] },
    // Длинный список не пружинит: четыре процента от него уже заметный скачок.
    open ? { duration: 640, easing: to - from < 800 ? SPRING : SETTLE } : { duration: 420, easing: SETTLE },
  );
  running.set(details, height);
  for (const child of details.children) {
    if (child.tagName === "SUMMARY") continue;
    child.animate(
      open
        ? { opacity: [0, 1], translate: ["0 -10px", "0 0"] }
        : { opacity: [1, 0], translate: ["0 0", "0 -6px"] },
      { duration: open ? 520 : 260, easing: SETTLE, fill: open ? "none" : "forwards", id: "soft" },
    );
  }
  height.onfinish = () => {
    running.delete(details);
    details.open = open;
    details.removeAttribute("data-closing");
    details.style.overflow = "";
    for (const child of details.children) {
      for (const animation of child.getAnimations()) if (animation.id === "soft") animation.cancel();
    }
  };
}

/** Все раскрывающиеся блоки студии и вопросы открываются и закрываются плавно. */
export default function SoftDetails() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const summary = (event.target as Element).closest("summary");
      const details = summary?.parentElement;
      if (event.defaultPrevented || !(details instanceof HTMLDetailsElement)) return;
      if (!details.matches(".cs details, .faq-row")) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();

      const open = !details.open || details.hasAttribute("data-closing");
      // Группу с общим name браузер закрывает рывком, поэтому дальше ведём её сами.
      if (details.name) {
        for (const mate of document.querySelectorAll<HTMLDetailsElement>("details[name]")) {
          mate.dataset.group = mate.name;
          mate.removeAttribute("name");
        }
      }
      const { group } = details.dataset;
      if (open && group) {
        for (const mate of document.querySelectorAll<HTMLDetailsElement>("details[data-group][open]")) {
          if (mate !== details && mate.dataset.group === group && !mate.hasAttribute("data-closing")) move(mate, false);
        }
      }
      move(details, open);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
