import Link from "next/link";
import { Ladder } from "./Flow";
import { glue } from "./glue";
import Path from "./Path";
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

/** Что ученик уже говорит на каждой ступени: фразы записаны голосом школы. */
const PHRASES = [
  { chinese: "你好", pinyin: "Nǐ hǎo,", russian: "здравствуйте" },
  { chinese: "你好，我叫李明。", pinyin: "Nǐ hǎo, wǒ jiào Lǐ Míng.", russian: "Здравствуйте, меня зовут Ли Мин" },
  { chinese: "今天比昨天冷。", pinyin: "Jīntiān bǐ zuótiān lěng.", russian: "Сегодня холоднее, чем вчера" },
  {
    chinese: "我觉得这个电影很有意思。",
    pinyin: "Wǒ juéde zhège diànyǐng hěn yǒu yìsi.",
    russian: "По-моему, этот фильм очень интересный",
  },
] as const;

const items = stages.map((stage) => ({
  title: (
    <Link href={stage.href} className="cs-link">
      {stage.title}
    </Link>
  ),
  body: `${stage.result} ${stage.topics}`,
}));

const LEAD =
  "Базовый курс HSK 1–2 рассчитан на 6 месяцев. Если база уже есть, начнёте со своего уровня: его определим на пробном уроке.";

/** Путь ученика по ступеням: в каталоге лесенкой, в городах ступени раскрываются и звучат. */
export default function Program({ title, speaking = false }: { title: string; speaking?: boolean }) {
  if (!speaking) return <Ladder id="programma" title={title} lead={LEAD} items={items} />;
  return (
    <section id="programma">
      <div className="cs-head">
        <h2>{title}</h2>
        <p>{glue(LEAD)}</p>
      </div>
      <Path stages={items.map((item, index) => ({ ...item, body: glue(item.body), phrase: PHRASES[index] }))} />
    </section>
  );
}
