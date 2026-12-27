"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { COURSES } from "@/components/studio/course-list";
import v from "./variants.module.css";

const STAGE = [
  { file: "mockups/cut-phone-hand-lesson", width: 1700, height: 2039, background: "#cdbeff", short: "Онлайн" },
  { file: "tablet", width: 1000, height: 1309, background: "#d3f56b", short: "Детям" },
  { file: "mockups/cut-phone-woman-writing", width: 1700, height: 1537, background: "#cfe3ff", short: "Взрослым" },
  { file: "mockups/cut-foldable-open-vocabulary", width: 1700, height: 1255, background: "#ffb9ae", short: "К экзамену HSK" },
  { file: "mockups/front-laptop-phone", width: 1825, height: 1337, background: "#eef4d9", short: "Команде" },
] as const;

/** Пять курсов на одном экране: выбор меняет предмет, цвет и описание. */
export default function Stage() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className={v.stageNames} role="group" aria-label="Кому нужен китайский">
        {STAGE.map((item, index) => (
          <button key={item.short} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            {item.short}
          </button>
        ))}
      </div>
      <div className={v.stagePlate} style={{ background: STAGE[active].background }}>
        {STAGE.map((item, index) => (
          <Image
            key={item.file}
            data-on={index === active}
            data-whole={!item.file.includes("/cut-")}
            src={`/studio/${item.file}.webp`}
            alt=""
            width={item.width}
            height={item.height}
            sizes="(max-width: 900px) 90vw, 700px"
            priority={index === 0}
          />
        ))}
      </div>
      <div className={v.stageInfo} aria-live="polite">
        {COURSES.map((course, index) => (
          <div key={course.href} hidden={index !== active}>
            <h3>
              <Link href={course.href} className="cs-link">
                {course.title}
              </Link>
            </h3>
            <p>{course.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
