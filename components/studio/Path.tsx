"use client";

import { useState, type ReactNode } from "react";
import { say } from "./voice";
import s from "./path.module.css";

export type PathStage = {
  title: ReactNode;
  body: ReactNode;
  /** Фраза, которую ученик говорит на этой ступени. Записана в voice.ts. */
  phrase: { chinese: string; pinyin: string; russian: string };
};

/** Путь ученика: выбранная ступень раскрывается, а фраза на ней от ступени к ступени длиннее. */
export default function Path({ stages }: { stages: readonly PathStage[] }) {
  const [active, setActive] = useState(0);
  return (
    <ol className={s.path} data-active={active}>
      {stages.map(({ title, body, phrase }, index) => (
        <li key={phrase.chinese} className="cs-on cs-tile" data-open={index === active}>
          <button
            type="button"
            className={s.open}
            aria-expanded={index === active}
            aria-label={`Ступень ${index + 1}`}
            onClick={() => {
              if (index === active) return;
              setActive(index);
              say(phrase.chinese);
            }}
          />
          <b className={s.number} aria-hidden="true">
            {index + 1}
          </b>
          <button
            type="button"
            className={s.phrase}
            tabIndex={index === active ? undefined : -1}
            onClick={(event) => say(phrase.chinese, event.currentTarget)}
          >
            <b lang="zh">{phrase.chinese}</b>
            <span className="cs-chip">
              {phrase.pinyin} {phrase.russian}
            </span>
          </button>
          <div>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
