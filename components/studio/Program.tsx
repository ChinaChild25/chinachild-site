import Link from "next/link";
import { getHskLevelBySlug } from "@/lib/hsk-levels";

const hsk1 = getHskLevelBySlug("hsk-1");
const hsk2 = getHskLevelBySlug("hsk-2");

const stages = [
  {
    href: "/learn/beginners",
    title: "Звуки и тоны",
    result: "Читаете любой слог и повторяете фразу с правильными тонами.",
    topics:
      "Четыре тона, пиньинь и порядок черт. Преподаватель сразу исправляет произношение: потом переучиваться дольше.",
  },
  {
    href: "/hsk/hsk-1",
    title: "Первые разговоры, HSK 1",
    result: hsk1?.outcome,
    topics: `Темы: ${hsk1?.topicAreas.join(", ")}.`,
  },
  {
    href: "/hsk/hsk-2",
    title: "Бытовое общение, HSK 2",
    result: hsk2?.outcome,
    topics: `Темы: ${hsk2?.topicAreas.join(", ")}.`,
  },
  {
    href: "/courses/hsk-preparation",
    title: "Учёба и работа, HSK 3–6",
    result: "Готовитесь к экзамену, который просят вузы и работодатели.",
    topics:
      "Чтение без пиньиня, сочинения, лексика для университета и работы. Материалы всех уровней есть на платформе.",
  },
];

/** Путь ученика по ступеням: общий для каталога и городов. */
export default function Program({ title }: { title: string }) {
  return (
    <section id="programma" className="cs-split">
      <div>
        <h2>{title}</h2>
        <p className="cs-lead" style={{ marginTop: 22 }}>
          Базовый курс HSK 1–2 рассчитан на 6 месяцев. Если база уже есть, начнёте со своего уровня:
          его определим на пробном уроке.
        </p>
      </div>
      <ol className="cs-list cs-steps">
        {stages.map((stage) => (
          <li key={stage.href}>
            <h3>
              <Link href={stage.href}>{stage.title}</Link>
            </h3>
            <p>
              {stage.result} {stage.topics}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
