"use client";

import { useState } from "react";
import { ChoiceChips } from "./chips";
import { say } from "./voice";
import s from "./city.module.css";

/** Название города по слогам: нажатый слог звучит. */
export function CityName({ syllables }: { syllables: readonly (readonly [string, string])[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className={s.name} lang="zh">
      {syllables.map(([hanzi, pinyin], index) => (
        <button
          key={hanzi}
          type="button"
          className={index === active ? s.on : undefined}
          onClick={() => {
            setActive(index);
            say(hanzi);
          }}
        >
          <b>{hanzi}</b>
          <small>{pinyin}</small>
        </button>
      ))}
    </div>
  );
}

const MOMENTS = [
  { value: "10", label: "Утром" },
  { value: "14", label: "Днём" },
  { value: "19", label: "Вечером" },
] as const;

const BEIJING_FROM_MOSCOW = 5;

/** Который час в городе, Москве и Пекине, когда у ученика начинается урок. */
export function CityClock({ city, mskOffset }: { city: string; mskOffset: number }) {
  const [hour, setHour] = useState<(typeof MOMENTS)[number]["value"]>("19");
  const time = (shift: number) => `${String((Number(hour) + shift + 24) % 24).padStart(2, "0")}:00`;
  const places = [
    { name: city, value: time(0) },
    ...(mskOffset ? [{ name: "Москва", value: time(-mskOffset) }] : []),
    { name: "Пекин", value: time(BEIJING_FROM_MOSCOW - mskOffset) },
  ];
  return (
    <div className={s.clock}>
      <ChoiceChips label="Когда удобно заниматься" options={MOMENTS} value={hour} onChange={setHour} />
      <dl aria-live="polite">
        {places.map((place) => (
          <div key={place.name}>
            <dt>{place.name}</dt>
            <dd>{place.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
