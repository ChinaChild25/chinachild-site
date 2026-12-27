"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChoiceChips } from "./chips";
import s from "./tutor.module.css";

const TUTORS = [
  {
    goal: "С нуля",
    name: "Анастасия Пономарёва",
    slug: "anastasia-ponomareva",
    photo: "teacher-ponomareva",
    about: "Ставит фонетику и объясняет грамматику через русский язык",
    background: "#cfe3ff",
  },
  {
    goal: "Ребёнку",
    name: "Милена-Мария Карлова",
    slug: "milena-karlova",
    photo: "teacher-karlova",
    about: "Востоковед, автор учебных пособий, ведёт школьников и по программе их школы",
    background: "#d3f56b",
  },
  {
    goal: "HSK и работа",
    name: "Анастасия Ерина",
    slug: "anastasia-erina",
    photo: "teacher-erina",
    about: "Готовит к HSK 1–4 и ведёт деловой китайский",
    background: "#cdbeff",
  },
  {
    goal: "Живая речь",
    name: "Чжао Ли",
    slug: "zhao-li",
    photo: "teacher-zhao",
    about: "Носитель путунхуа: разговорная скорость и культурный контекст",
    background: "#ffb9ae",
  },
] as const;

type Goal = (typeof TUTORS)[number]["goal"];

/** Шапка: цель ученика выбирает преподавателя. */
export function TutorHero({ children, action }: { children: ReactNode; action: ReactNode }) {
  const [goal, setGoal] = useState<Goal>("С нуля");
  const active = TUTORS.find((tutor) => tutor.goal === goal) ?? TUTORS[0];
  return (
    <section
      className={`cs-block cs-on ${s.hero}`}
      style={{ "--bg": active.background } as CSSProperties}
    >
      <div className={s.heroText}>
        {children}
        <div className={s.pick}>
          <p>Кому нужен репетитор?</p>
          <ChoiceChips
            label="Цель занятий"
            options={TUTORS.map((tutor) => ({ value: tutor.goal, label: tutor.goal }))}
            value={goal}
            onChange={setGoal}
          />
        </div>
        {action}
      </div>
      <div className={s.portraits} aria-live="polite">
        {TUTORS.map((tutor, index) => (
          <figure key={tutor.slug} data-active={tutor === active} aria-hidden={tutor !== active}>
            <Image
              src={`/studio/${tutor.photo}.webp`}
              alt={tutor.name}
              width={900}
              height={900}
              sizes="(max-width: 760px) 92vw, 760px"
              priority={index === 0}
            />
            <figcaption>
              <Link href={`/team/${tutor.slug}`} tabIndex={tutor === active ? undefined : -1}>
                {tutor.name}
              </Link>
              {tutor.about}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const MINUTES = Array.from({ length: 60 }, (_, index) => index);

/** 60 минут урока кружками: сколько из них преподаватель занят одним учеником. */
export function MinuteDots({ single }: { single: boolean }) {
  const mine = single ? 60 : 12;
  return (
    <>
      <div className={s.dots} aria-hidden="true">
        {MINUTES.map((minute) => (
          <i key={minute} data-mine={minute < mine} style={{ "--i": minute } as CSSProperties} />
        ))}
      </div>
      <p aria-live="polite">
        {single
          ? "Все 60 минут преподаватель занят только вами"
          : "Около 12 минут из 60, если делить время поровну. Остальное — диалоги с группой"}
      </p>
    </>
  );
}

/** Час урока точками: сколько минут достаётся одному ученику. */
export function LessonMinutes({ children }: { children: ReactNode }) {
  const [format, setFormat] = useState<"single" | "group">("single");
  return (
    <section className={`cs-block ${s.minutes}`}>
      <div>
        {children}
        <ChoiceChips
          label="Формат занятия"
          options={[
            { value: "single", label: "Один на один" },
            { value: "group", label: "Группа из 5" },
          ]}
          value={format}
          onChange={setFormat}
        />
      </div>
      <div className={s.hour}>
        <MinuteDots single={format === "single"} />
      </div>
    </section>
  );
}
