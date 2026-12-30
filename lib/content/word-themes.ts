import type { HskVersionId, WordCard } from "@/lib/content/types";

export type WordTheme = { id: string; name: string; words: WordCard[] };

/** Темы слов HSK 1. Собраны вручную: в базе у слов тем нет. */
const HSK_1: readonly (readonly [id: string, name: string, words: string])[] = [
  ["lyudi", "Люди и семья", "我 你 他 她 我们 人 名字 老师 学生 朋友 爸爸 妈妈 儿子 女儿 同学 先生 小姐 医生 谁"],
  ["vezhlivost", "Вежливые слова", "你好 再见 谢谢 不客气 对不起 没关系 请 喂"],
  ["chisla", "Числа и счёт", "一 二 三 四 五 六 七 八 九 十 零 几 多少 多 少 些 个 本 块 岁 号"],
  ["vremya", "Время и погода", "今天 明天 昨天 现在 年 月 日 星期 上午 中午 下午 早上 晚上 点 分钟 小时 时候 时间 天气 下雨 冷 热"],
  ["eda", "Еда и покупки", "米饭 菜 水果 苹果 茶 水 杯子 吃 喝 买 钱 饭店 饭馆 商店"],
  ["dom", "Дом и вещи", "家 桌子 椅子 衣服 书 电脑 电视 电影 电话 手机 东西 猫 狗 字"],
  ["gorod", "Город и дорога", "中国 北京 学校 医院 火车站 飞机 出租车 里 上 下 前面 后面 来 去 回 坐 住 在"],
  ["deystviya", "Действия и чувства", "爱 喜欢 想 要 会 能 可以 看 看见 听 说话 读 写 学习 工作 做 开 睡觉 打电话 认识 知道 问 叫 高兴"],
];

/** Остальные уровни: части речи из базы. */
const SPEECH: readonly (readonly [id: string, name: string, kinds: string])[] = [
  ["sushchestvitelnye", "Существительные", "noun time"],
  ["glagoly", "Глаголы", "verb auxiliary modal_verb"],
  ["prilagatelnye", "Прилагательные", "adjective"],
  ["narechiya", "Наречия", "adverb"],
  ["mestoimeniya", "Местоимения", "pronoun"],
  ["chisla", "Числа и счётные слова", "numeral measure_word measure-word"],
  ["svyazki", "Предлоги, союзы и частицы", "preposition conjunction particle interjection prefix suffix"],
  ["vyrazheniya", "Фразы и выражения", "phrase idiom expression"],
];

/** Слова уровня по группам. Каждое слово попадает ровно в одну. */
export function groupWords(words: readonly WordCard[], version: HskVersionId, level: string): WordTheme[] {
  const byTheme = version === "2.0" && level === "1";
  const rows = byTheme ? HSK_1 : SPEECH;
  const place = new Map(rows.flatMap(([id, , list]) => list.split(" ").map((item) => [item, id] as const)));
  const groupOf = (word: WordCard) => place.get(byTheme ? word.simplified : (word.partOfSpeech ?? ""));
  const rest = byTheme ? "Вопросы и частицы" : "Другие слова";
  return [
    ...rows.map(([id, name]) => ({ id, name, words: words.filter((word) => groupOf(word) === id) })),
    { id: "drugie", name: rest, words: words.filter((word) => !groupOf(word)) },
  ].filter((theme) => theme.words.length > 0);
}
