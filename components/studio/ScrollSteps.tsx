"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Помечает раздел номером шага, до которого дочитал посетитель: data-step.
 * Кадр рядом и яркость шагов меняются в стилях, без перерисовки React.
 */
export default function ScrollSteps({
  id,
  className,
  style,
  children,
}: {
  id?: string;
  className: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const steps = [...root.querySelectorAll("ol > li")];
    // Шаг начат, когда его верх поднялся выше 60% экрана.
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.6;
        const step = steps.filter((item) => item.getBoundingClientRect().top < line).length;
        root.dataset.step = String(Math.max(1, step));
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    steps.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={className} style={style} data-step={1}>
      {children}
    </section>
  );
}
