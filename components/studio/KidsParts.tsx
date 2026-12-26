"use client";

import { useState, type ReactNode } from "react";
import { say } from "./voice";
import s from "./kids.module.css";

/** 玩 рассыпается по нажатию и собирается обратно. Сами черты приходят с сервера. */
export function Toy({ children }: { children: ReactNode }) {
  const [scattered, setScattered] = useState(false);
  return (
    <button
      type="button"
      className={s.toy}
      data-scattered={scattered}
      aria-label="Рассыпать и собрать иероглиф 玩, играть"
      onClick={() => {
        if (scattered) say("玩");
        setScattered(!scattered);
      }}
    >
      {children}
      <small>
        <b>wán</b>, играть. Нажмите, чтобы {scattered ? "собрать" : "рассыпать"}
      </small>
    </button>
  );
}

const GUESSES = [
  { hanzi: "火", reply: "Это огонь, huǒ. А гора?", right: false },
  { hanzi: "山", reply: "Верно! Гора, shān", right: true },
  { hanzi: "木", reply: "Это дерево, mù. А гора?", right: false },
];

export function MountainGame() {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className={s.game}>
      <p aria-live="polite">{picked === null ? "Где здесь гора?" : GUESSES[picked].reply}</p>
      {GUESSES.map((guess, index) => (
        <button
          key={guess.hanzi}
          type="button"
          lang="zh"
          className={index === picked ? (guess.right ? s.yes : s.no) : undefined}
          onClick={() => {
            setPicked(index);
            say(guess.hanzi);
          }}
        >
          {guess.hanzi}
        </button>
      ))}
    </div>
  );
}
