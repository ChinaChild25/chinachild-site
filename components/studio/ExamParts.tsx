"use client";

import { useState } from "react";
import { hasVoice, say } from "./voice";
import s from "./exam.module.css";

type Sentence = { chinese: string; pinyin: string; russian: string };

/** Примеры фраз уровня: крупно по-китайски, перевод и чтение по нажатию. */
export function Phrases({ items }: { items: readonly Sentence[] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      {items.every((item) => hasVoice(item.chinese)) ? (
        <p className={s.hint}>Нажмите на фразу, чтобы послушать</p>
      ) : null}
      <ul className={s.phrases}>
        {items.map((item, index) => (
          <li key={item.chinese} data-active={index === active}>
            <button
              type="button"
              aria-expanded={index === active}
              onClick={() => {
                setActive(index);
                say(item.chinese);
              }}
            >
              <span lang="zh">{item.chinese}</span>
            </button>
            <p>
              <span>{item.pinyin}</span>
              {item.russian}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
