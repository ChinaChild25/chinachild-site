"use client";

import { useState, type ReactNode } from "react";
import LeadForm from "@/components/forms/LeadForm";
import { ChoiceChips } from "./chips";
import Tone from "./Tone";
import { say } from "./voice";
import LicenseFolder from "./LicenseFolder";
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
      <div className={s.syllables} role="group" aria-label="Четыре тона одного слога">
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
            {item.pinyin}
          </button>
        ))}
      </div>
      <div className={s.tone} aria-live="polite">
        <div>
          <h3>{current.ru}</h3>
          <p>{current.name} тон</p>
        </div>
        <b lang="zh">{current.hanzi}</b>
        <Tone key={current.tone} tone={current.tone} play={touched} />
      </div>
    </>
  );
}

const GOALS: Readonly<Record<string, { hanzi: string; word: string; text: string; tone: "lime" | "lilac" | "pink" }>> = {
  HSK: {
    hanzi: "考试",
    word: "kǎoshì, экзамен",
    text: "Покажем ближайшую ступень HSK и задания, которые надо тренировать.",
    tone: "lime",
  },
  Работа: {
    hanzi: "合同",
    word: "hétong, договор",
    text: "Сразу обсудим лексику под переговоры, переписку и созвоны.",
    tone: "lilac",
  },
  Переезд: {
    hanzi: "搬家",
    word: "bānjiā, переезжать",
    text: "Начнём с быта: рассказать о себе, объяснить маршрут.",
    tone: "pink",
  },
  Путешествия: {
    hanzi: "车票",
    word: "chēpiào, билет",
    text: "Начнём с фраз для поездки: купить билет, заказать еду.",
    tone: "lime",
  },
  Школа: {
    hanzi: "作业",
    word: "zuòyè, домашнее задание",
    text: "Посмотрим, что проходят в школе, и подберём занятия под эту программу.",
    tone: "lilac",
  },
  "Разговорная практика": {
    hanzi: "聊天",
    word: "liáotiān, болтать",
    text: "Для живой речи подберём носителя путунхуа.",
    tone: "pink",
  },
};

/** Цель на первом шаге меняет слово, начало урока и цвет карточки. Значки приходят готовыми с сервера. */
export function GoalChips({ options }: { options: readonly { value: string; label: ReactNode }[] }) {
  const [value, setValue] = useState("Работа");
  const goal = GOALS[value];
  return (
    <div className={s.goal} data-tone={goal.tone}>
      <ChoiceChips
        label="Цель занятий"
        className={s.goals}
        options={options}
        value={value}
        onChange={setValue}
      />
      <div key={value} className={s.goalWord} aria-live="polite">
        <p>
          {goal.word}
          <span>{goal.text}</span>
        </p>
        <b lang="zh">{goal.hanzi}</b>
      </div>
    </div>
  );
}

const REPLIES: Readonly<Record<string, string>> = {
  "Начать с нуля": "Хорошо. На уроке покажем пиньинь, четыре тона и первые фразы.",
  "Подготовиться к HSK": "Хорошо. Покажем ближайшую ступень HSK и задания, которые надо тренировать.",
  "Для работы": "Хорошо. Обсудим лексику под переговоры, переписку и созвоны.",
  "Для ребёнка от 7 лет": "Хорошо. Расскажем, как занимаемся с детьми: индивидуально и в мини-группе.",
  "Пока просто спросить": "Спрашивайте, это бесплатно и ни к чему не обязывает.",
};

const REASONS = Object.keys(REPLIES).map((value) => ({ value, label: value }));

export function TrialForm({ intro, note }: { intro: ReactNode; note: ReactNode }) {
  const [reason, setReason] = useState<string | null>(null);
  return (
    <>
      <div>
        {intro}
        <ChoiceChips label="Зачем вам китайский" options={REASONS} value={reason} onChange={setReason} />
        <p key={reason} className={s.reply} data-on={reason !== null} aria-live="polite">
          {reason ? REPLIES[reason] : "Выберите цель, и мы передадим её преподавателю"}
        </p>
        {note}
      </div>
      <div className={s.send}>
        <LeadForm short marketing source="free-trial-page" note={reason ? `Цель: ${reason}` : ""} />
        <LicenseFolder angle="side" sizes="(max-width: 760px) 90vw, 440px" />
      </div>
    </>
  );
}
