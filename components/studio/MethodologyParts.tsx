"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./methodology.module.css";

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
