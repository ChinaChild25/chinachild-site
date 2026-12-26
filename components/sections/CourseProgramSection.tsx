import LinkRows from "@/components/sections/LinkRows";
import SectionShell from "@/components/ui/SectionShell";
import { getHskLevelBySlug } from "@/lib/hsk-levels";

const hsk1 = getHskLevelBySlug("hsk-1");
const hsk2 = getHskLevelBySlug("hsk-2");

const stages = [
  {
    href: "/learn/beginners",
    label: "Первые недели",
    title: "Звуки и тоны",
    topics: "Четыре тона, пиньинь и порядок черт. Преподаватель сразу исправляет произношение: потом переучиваться дольше.",
    result: "Читаете любой слог и повторяете фразу с правильными тонами.",
  },
  {
    href: "/hsk/hsk-1",
    label: "HSK 1",
    title: "Первые разговоры",
    topics: `Темы: ${hsk1?.topicAreas.join(", ")}.`,
    result: hsk1?.outcome,
  },
  {
    href: "/hsk/hsk-2",
    label: "HSK 2",
    title: "Бытовое общение",
    topics: `Темы: ${hsk2?.topicAreas.join(", ")}.`,
    result: hsk2?.outcome,
  },
  {
    href: "/courses/hsk-preparation",
    label: "HSK 3–6",
    title: "Учёба и работа",
    topics: "Чтение без пиньиня, сочинения, лексика для университета и работы. Материалы всех уровней есть на платформе.",
    result: "Готовитесь к экзамену, который просят вузы и работодатели.",
  },
];

/** What a student learns stage by stage, shared by the course catalogue and city pages. */
export default function CourseProgramSection({ title }: { title: string }) {
  return (
    <SectionShell
      id="programma"
      title={title}
      description="Базовый курс HSK 1–2 рассчитан на 6 месяцев. Если база уже есть, начнёте со своего уровня — его определим на пробном уроке."
    >
      <LinkRows
        rows={stages.map(({ topics, result, ...stage }) => ({
          ...stage,
          body: (
            <>
              <p>{topics}</p>
              <p className="mt-2 text-[#1b1b1b]">{result}</p>
            </>
          ),
        }))}
      />
    </SectionShell>
  );
}
