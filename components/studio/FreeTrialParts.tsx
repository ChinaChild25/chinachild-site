"use client";

import { useState, type ReactNode } from "react";
import LeadForm from "@/components/forms/LeadForm";
import { ChoiceChips } from "./chips";
import Tone from "./Tone";
import { say } from "./voice";
import s from "./free-trial.module.css";

const TONES = [
  { hanzi: "妈", pinyin: "mā", ru: "мама", name: "ровный", tone: 1 },
  { hanzi: "麻", pinyin: "má", ru: "конопля", name: "восходящий", tone: 2 },
  { hanzi: "马", pinyin: "mǎ", ru: "лошадь", name: "нисходяще-восходящий", tone: 3 },
  { hanzi: "骂", pinyin: "mà", ru: "ругать", name: "падающий", tone: 4 },
] as const;

export function ToneDemo() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const current = TONES[active];

  return (
    <>
      <div className={s.big}>
        <b lang="zh">{current.hanzi}</b>
        <div>
          <Tone key={current.tone} tone={current.tone} play={touched} />
        </div>
      </div>
      <div className={s.list}>
        {TONES.map((item, index) => (
          <button
            key={item.hanzi}
            type="button"
            aria-pressed={index === active}
            onClick={() => {
              setActive(index);
              setTouched(true);
              say(item.hanzi);
            }}
          >
            <Tone tone={item.tone} />
            <span>
              <i>{item.pinyin}</i>
              <br />
              <small>{item.name}</small>
            </span>
            <i>{item.ru}</i>
          </button>
        ))}
      </div>
    </>
  );
}

/** Метки цели на первом шаге: значки приходят готовыми с сервера. */
export function GoalChips({ options }: { options: readonly { value: string; label: ReactNode }[] }) {
  const [value, setValue] = useState("Работа");
  return (
    <ChoiceChips
      label="Цель занятий"
      className={s.goals}
      options={options}
      value={value}
      onChange={setValue}
    />
  );
}

const REASONS = [
  { value: "Начать с нуля", label: "Начать с нуля" },
  { value: "Подготовиться к HSK", label: "Подготовиться к HSK" },
  { value: "Для работы", label: "Для работы" },
  { value: "Для ребёнка от 7 лет", label: "Для ребёнка от 7 лет" },
  { value: "Пока просто спросить", label: "Пока просто спросить" },
] as const;

export function TrialForm({ intro, note }: { intro: ReactNode; note: ReactNode }) {
  const [reason, setReason] = useState<string | null>(null);
  return (
    <>
      <div>
        {intro}
        <ChoiceChips label="Зачем вам китайский" options={REASONS} value={reason} onChange={setReason} />
        {note}
      </div>
      <LeadForm short marketing source="free-trial-page" note={reason ? `Цель: ${reason}` : ""} />
    </>
  );
}
