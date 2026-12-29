"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import s from "../article.module.css";

export type TocItem = { id: string; text: string };

export default function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [expanded, setExpanded] = useState(false);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const headings = items.map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const threshold = 110;
      let id = items[0]?.id;
      for (const heading of headings) {
        if (!heading) continue;
        if (heading.getBoundingClientRect().top > threshold) break;
        id = heading.id;
      }
      setActive(id);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  useEffect(() => {
    const side = expanded ? nav.current?.querySelector("ol") : nav.current?.parentElement;
    const link = nav.current?.querySelector("[aria-current]");
    if (!link || !side || side.scrollHeight <= side.clientHeight) return;
    const box = side.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < box.top || item.bottom > box.bottom) {
      side.scrollTop += item.top - box.top - box.height / 2;
    }
  }, [active, expanded]);

  return (
    <nav ref={nav} onKeyDown={event => {
      if (expanded && event.key === "Escape") {
        setExpanded(false);
        nav.current?.querySelector("button")?.focus();
      }
    }} aria-label="Оглавление" className={s.toc}>
      <span>Оглавление</span>
      <button type="button" aria-expanded={expanded} aria-controls="article-sections"
        onClick={() => setExpanded(!expanded)}>
        Оглавление <ChevronDown size={20} aria-hidden />
      </button>
      <ol id="article-sections">
        {items.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setExpanded(false)}>{text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
