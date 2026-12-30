import type { GrammarArticleCard } from "@/lib/content/types";
import { tint } from "./tints";

/** Темы правил в порядке показа. Номер темы задаёт её цвет. */
const TOPICS = [
  { id: "poryadok-slov", name: "Порядок слов" },
  { id: "voprosy", name: "Вопросы" },
  { id: "otricanie", name: "Отрицание" },
  { id: "chasticy", name: "Частицы" },
  { id: "vremya", name: "Время и вид действия" },
  { id: "dopolneniya", name: "Комплементы" },
  { id: "modalnye", name: "Модальные глаголы" },
  { id: "narechiya", name: "Наречия" },
  { id: "predlogi", name: "Предлоги и конструкции" },
  { id: "sravneniya", name: "Сравнения" },
  { id: "soyuzy", name: "Союзы и сложные предложения" },
] as const;
type TopicId = (typeof TOPICS)[number]["id"];

/** Раздел базы → тема. Правило лежит в нескольких разделах, тему даёт первый подходящий. */
const BY_SECTION: readonly (readonly [string, TopicId])[] = [
  ["questions", "voprosy"],
  ["negative-sentences", "otricanie"],
  ["comparisons", "sravneniya"],
  ["particles", "chasticy"],
  ["complements", "dopolneniya"],
  ["modal-verbs", "modalnye"],
  ["time-and-aspect", "vremya"],
  ["conjunctions", "soyuzy"],
  ["prepositions", "predlogi"],
  ["adverbs", "narechiya"],
];

type Sorted = Pick<GrammarArticleCard, "title" | "sections">;

function topicIndex({ title, sections }: Sorted): number {
  const slugs = new Set(sections.map((section) => section.slug));
  const id =
    slugs.has("sentence-structure") && /порядок/i.test(title)
      ? "poryadok-slov"
      : (BY_SECTION.find(([slug]) => slugs.has(slug))?.[1] ?? "poryadok-slov");
  return TOPICS.findIndex((topic) => topic.id === id);
}

export const ruleTint = (rule: Sorted) => tint(topicIndex(rule));

/** Правила по темам, внутри темы от начального уровня к старшему. */
export function groupRules(rules: readonly GrammarArticleCard[]) {
  const level = (rule: GrammarArticleCard) => Number(rule.difficultyHskLevel ?? 9);
  return TOPICS.map((topic, index) => ({
    ...topic,
    rules: rules.filter((rule) => topicIndex(rule) === index).sort((a, b) => level(a) - level(b)),
  })).filter((topic) => topic.rules.length > 0);
}
