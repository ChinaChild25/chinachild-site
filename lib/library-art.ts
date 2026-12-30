// Tag and section pages with the same topic share a composition.
const topics = new Map([
  ["hsk-1", "old1"], ["hsk-2", "old2"], ["hsk-3", "old3"],
  ["new-hsk-1", "new1"], ["new-hsk-2", "new2"], ["new-hsk-3", "new3"],
  ["new-hsk", "modern"],
  ["beginner-grammar", "archive"],
  ["parts-of-speech", "tags"],
  ["reduplication", "repeat"],
  ["de-de-de", "particles"], ["particles", "particles"],
  ["le-particle", "le"],
  ["verb-suffixes", "suffix"],
  ["colloquial-particles", "colloquial"],
  ["verbs", "verb"],
  ["numerals", "abacus"],
  ["measure-words", "measure"],
  ["complements", "complement"],
  ["pronouns", "pronouns"],
  ["adverbs", "adverb"],
  ["modal-verbs", "modal"],
  ["adjectives", "adjective"],
  ["nouns", "nouns"],
  ["conjunctions", "conjunction"],
  ["prepositions", "preposition"],
  ["etiquette", "etiquette"],
  ["colloquial-phrases", "quote"],
  ["phrases", "phrase"],
  ["spoken-chinese", "voice"],
  ["utterance-structure", "joinery"],
  ["sentence-structure", "joinery"],
  ["structures", "joinery"],
  ["negative-sentences", "negative"],
  ["questions", "question"],
  ["time-adverbials", "clock"], ["time-and-aspect", "clock"],
  ["comparisons", "compare"],
  ["rhetorical-questions", "rhetorical"],
]);

export function topicArt(slug: string) {
  return topics.get(slug) ?? "archive";
}

export function libraryImage(name: string, width: 540 | 1080 = 1080, dark = false) {
  const suffix = /^(old|new)\d$/.test(name) ? "" : dark ? "-dark" : "-light";
  return `/heroes/library/${name}${suffix}-${width}.webp`;
}

export function levelImage(version: string, level: string) {
  const available = version === "new-hsk" ? /^[1-6]$/ : /^[1-4]$/;
  return available.test(level) ? `/dictionary/${version}-${level}.webp` : null;
}

const examples: Record<string, string> = {
  stairs: "Лестница уровней владения китайским языком",
  classic: "Шкала экзамена HSK 2.0", modern: "Шкала экзамена HSK 3.0",
  voice: "Микрофон и звуковая волна китайской речи",
  abacus: "Числа 一, 二, 三 и счёты", adjective: "很好 — очень хорошо", adverb: "很快 — очень быстро",
  archive: "Папка с правилами 语法", clock: "昨天, 今天, 明天 — вчера, сегодня, завтра",
  colloquial: "走吧 — пойдём", compare: "大 и 小 — большой и маленький",
  complement: "听懂 — понять на слух", conjunction: "你和我 — ты и я",
  dictionary: "Клавиша 词 — слово, cí", etiquette: "谢谢 — спасибо",
  joinery: "Порядок слов в предложении 我爱你", le: "下雨了 — пошёл дождь",
  measure: "一杯茶 — одна чашка чая", modal: "会说 — уметь говорить",
  negative: "Два отрицания 不 и 没", nouns: "人, 山, 水 — человек, гора, вода",
  particles: "Частицы 的, 得 и 地 читаются de", phrase: "没关系 — ничего страшного",
  preposition: "在家 — дома", pronouns: "我, 你, 他 — я, ты, он",
  question: "Вопросительная частица 吗", quote: "你好 — здравствуйте",
  repeat: "Удвоение глагола 看看", rhetorical: "难道 в риторическом вопросе",
  suffix: "听过 — слышал раньше", tags: "名词, 动词, 副词 — существительное, глагол, наречие",
  verb: "读 и 写 — читать и писать",
};

export function libraryAlt(name: string) {
  const level = /^(new|old)([1-3])$/.exec(name);
  if (level) return `Бирка HSK ${level[2]} по шкале ${level[1] === "new" ? "3.0" : "2.0"}`;
  return examples[name] ?? "";
}
