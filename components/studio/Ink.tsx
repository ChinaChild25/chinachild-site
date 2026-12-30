"use client";

import { useId, useState, type CSSProperties } from "react";
import AudioButton, { type LazyAudioRequest } from "@/components/content/AudioButton";
import type { Strokes, StrokeSet } from "@/lib/content/strokes";
import s from "./ink.module.css";

/** Иероглиф, который пишется по чертам. Без движения виден сразу целиком. */
function Ink({ data, from }: { data: Strokes; from: number }) {
  const id = useId().replace(/\W/g, "");
  const [outlines, lines] = data;
  return (
    <svg className={s.ink} viewBox="0 0 1024 1024" aria-hidden="true">
      <g transform="translate(0 900) scale(1 -1)">
        {outlines.map((d, i) => <path key={i} id={`${id}-${i}`} d={d} className={s.ghost} />)}
        {outlines.map((_, i) => (
          <g key={i}>
            <clipPath id={`${id}-c${i}`}><use href={`#${id}-${i}`} /></clipPath>
            <path
              clipPath={`url(#${id}-c${i})`}
              className={s.stroke}
              pathLength={1}
              style={{ "--i": from + i } as CSSProperties}
              d={`M${lines[i].map((point) => point.join(" ")).join("L")}`}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Знаки по одному: каждый следующий ждёт предыдущий. Без данных о чертах остаётся шрифт. */
function Signs({ text, strokes }: { text: string; strokes: StrokeSet | null }) {
  const signs = [...text];
  return signs.map((c, i) => {
    const data = strokes?.[c];
    if (!data) return <b key={i} lang="zh">{c}</b>;
    const from = signs.slice(0, i).reduce((n, sign) => n + (strokes[sign] ? strokes[sign][0].length + 1 : 0), 0);
    return <b key={i} lang="zh" className={s.drawn}><i>{c}</i><Ink data={data} from={from} /></b>;
  });
}

/** Крупный знак страницы: пишется при открытии и ещё раз по нажатию. */
export function BigInk({ text, strokes, look }: { text: string; strokes: StrokeSet; look: "cells" | "word" }) {
  const [run, setRun] = useState(0);
  const size = [...text].length;
  return (
    <button
      type="button"
      className={look === "cells" ? s.giant : s.word}
      data-n={size}
      style={{ "--n": size } as CSSProperties}
      aria-label={`Написать ${text} ещё раз`}
      title="Написать ещё раз"
      onClick={() => setRun(run + 1)}
    >
      <span key={run}><Signs text={text} strokes={strokes} /></span>
    </button>
  );
}

export type Phrase = {
  hanzi: string;
  pinyin: string;
  ru: string;
  literal?: string;
  audio?: string;
  lazy: LazyAudioRequest;
  /** Где во фразе стоит слово правила и сколько в нём знаков; 0 — слова во фразе нет. */
  from: number;
  size: number;
};

/** Прописи: слово правила напечатано бледно, нажатие пишет его по чертам и включает фразу. */
export function Tracing({ phrases, strokes }: { phrases: readonly Phrase[]; strokes: StrokeSet }) {
  const [done, setDone] = useState<readonly number[]>([]);
  const longest = Math.max(...phrases.map((phrase) => [...phrase.hanzi].length));
  const cell = (c: string, k: number) => <b key={k} lang="zh">{c}</b>;
  return (
    <ol className={s.trace} style={{ "--max": longest } as CSSProperties}>
      {phrases.map((phrase, i) => {
        const signs = [...phrase.hanzi];
        const own = signs.slice(phrase.from, phrase.from + phrase.size).join("");
        const written = done.includes(i);
        return (
          <li key={i}>
            <AudioButton src={phrase.audio} lazyRequest={phrase.lazy} ariaLabel={`Прослушать: ${phrase.ru || phrase.hanzi}`} />
            <div className={s.cells}>
              {phrase.size ? (
                <>
                  {signs.slice(0, phrase.from).map(cell)}
                  <button
                    type="button"
                    data-open={written ? "" : undefined}
                    aria-label={`Написать ${own}`}
                    onClick={(event) => {
                      event.currentTarget
                        .closest("li")
                        ?.querySelector<HTMLButtonElement>(".audio-wave-button:not([data-state=playing])")
                        ?.click();
                      setDone((old) => (old.includes(i) ? old : [...old, i]));
                    }}
                  >
                    <Signs key={written ? "ink" : "pale"} text={own} strokes={written ? strokes : null} />
                  </button>
                  {signs.slice(phrase.from + phrase.size).map(cell)}
                </>
              ) : signs.map(cell)}
            </div>
            <p>
              {phrase.ru}
              <small>{phrase.pinyin}</small>
              {phrase.literal ? <small>Дословно: {phrase.literal}</small> : null}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
