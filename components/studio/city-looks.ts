import type { PatternName } from "./patterns";

type CityLook = {
  /** Название города по-китайски, по слогам. Каждый слог записан в voice.ts. */
  name: readonly (readonly [hanzi: string, pinyin: string])[];
  note: string;
  /** Фон, цвет иероглифов, цвет текста. */
  colors: readonly [background: string, hanzi: string, text: string];
  /** Положение снимка города в шапке: ширина, отступ справа и снизу. */
  photo: { width: string; right: string; bottom: string; mobile: string; multiply?: boolean };
  /** Кусок открытки /cities/*.webp для карусели: x, y, ширина, высота. */
  crop: readonly [x: number, y: number, width: number, height: number];
  pattern: readonly [name: PatternName, base: string, mark: string];
  form: string;
  prices?: "pink" | "lime" | "sky";
};

const INK = "#1f1f1f";

/** Как выглядит страница каждого города. Тексты и факты лежат в lib/cities.ts. */
export const CITY_LOOKS: Readonly<Record<string, CityLook>> = {
  moscow: {
    name: [["莫", "mò"], ["斯", "sī"], ["科", "kē"]],
    note: "Так пишут «Москва» по-китайски: Мо-сы-кэ. На фото гостиница «Украина».",
    colors: ["#5b45ea", "#cdbeff", "#ffffff"],
    photo: { width: "min(23.5%, 335px)", right: "5%", bottom: "0px", mobile: "35%" },
    crop: [330, 0, 415, 610],
    pattern: ["ton", "#5b45ea", "#cdbeff"],
    form: "#efeaff",
  },
  "saint-petersburg": {
    name: [["圣", "shèng"], ["彼", "bǐ"], ["得", "dé"], ["堡", "bǎo"]],
    note: "Так пишут «Санкт-Петербург» по-китайски: Шэн-би-дэ-бао. 圣 значит «святой», 堡 — «крепость». На фото Исаакиевский собор.",
    colors: ["#cdbeff", "#5b45ea", INK],
    photo: { width: "min(46%, 660px)", right: "0px", bottom: "var(--z)", mobile: "88%" },
    crop: [258, 232, 480, 400],
    pattern: ["mi", "#5b45ea", "#cdbeff"],
    form: "#efeaff",
  },
  kazan: {
    name: [["喀", "kā"], ["山", "shān"]],
    note: "Так пишут «Казань» по-китайски: Ка-шань. 山 само по себе значит «гора». На фото мечеть Кул-Шариф.",
    colors: ["#2b3d28", "#d3f56b", "#ffffff"],
    photo: { width: "min(37%, 530px)", right: "0px", bottom: "0px", mobile: "56%" },
    crop: [345, 55, 400, 570],
    pattern: ["shan", "#2b3d28", "#d3f56b"],
    form: "#eef4d9",
  },
  ekaterinburg: {
    name: [["叶", "yè"], ["卡", "kǎ"], ["捷", "jié"], ["琳", "lín"], ["堡", "bǎo"]],
    note: "Так пишут «Екатеринбург» по-китайски: Е-ка-цзе-линь-бао. 堡 значит «крепость». На фото дом Севастьянова.",
    colors: ["#ffb9ae", "#ff6338", INK],
    photo: { width: "min(44%, 630px)", right: "0px", bottom: "var(--z)", mobile: "92%" },
    crop: [278, 305, 460, 330],
    pattern: ["hui", "#ff6338", "#ffd9cf"],
    form: "#ffe9e3",
    prices: "lime",
  },
  novosibirsk: {
    name: [["新", "xīn"], ["西", "xī"], ["伯", "bó"], ["利", "lì"], ["亚", "yà"]],
    note: "Так пишут «Новосибирск» по-китайски: Синь-си-бо-ли-я, «новая Сибирь». На фото Бугринский мост.",
    colors: ["#d3f56b", "#2b3d28", INK],
    photo: { width: "min(50%, 700px)", right: "0px", bottom: "var(--z)", mobile: "96%", multiply: true },
    crop: [225, 262, 510, 373],
    pattern: ["ren", "#2b3d28", "#d3f56b"],
    form: "#eef4d9",
  },
  krasnodar: {
    name: [["克", "kè"], ["拉", "lā"], ["斯", "sī"], ["诺", "nuò"], ["达", "dá"], ["尔", "ěr"]],
    note: "Так пишут «Краснодар» по-китайски: Кэ-ла-сы-но-да-эр. На фото зеркальные скульптуры в городе.",
    colors: ["#ff6338", "#ffffff", INK],
    photo: { width: "min(41%, 580px)", right: "7%", bottom: "var(--z)", mobile: "76%" },
    crop: [195, 290, 540, 350],
    pattern: ["hui", "#ff6338", "#ffd9cf"],
    form: "#ffe9e3",
  },
  "rostov-on-don": {
    name: [["顿", "dùn"], ["河", "hé"], ["畔", "pàn"], ["罗", "luó"], ["斯", "sī"], ["托", "tuō"], ["夫", "fū"]],
    note: "Так пишут «Ростов-на-Дону» по-китайски: Дунь-хэ-пань Ло-сы-то-фу, «Ростов на берегу Дона». На фото кафедральный собор.",
    colors: ["#1f5bff", "#ffffff", "#ffffff"],
    photo: { width: "min(27%, 380px)", right: "6%", bottom: "var(--z)", mobile: "52%" },
    crop: [262, 5, 480, 620],
    pattern: ["mi", "#1f5bff", "#cfe3ff"],
    form: "#e3eeff",
  },
  vladivostok: {
    name: [["符", "fú"], ["拉", "lā"], ["迪", "dí"], ["沃", "wò"], ["斯", "sī"], ["托", "tuō"], ["克", "kè"]],
    note: "Так пишут «Владивосток» по-китайски: Фу-ла-ди-во-сы-то-кэ. На фото вантовый мост.",
    colors: ["#cfe3ff", "#1f5bff", INK],
    photo: { width: "min(28%, 400px)", right: "0px", bottom: "var(--z)", mobile: "50%", multiply: true },
    crop: [370, 75, 375, 550],
    pattern: ["shan", "#1f5bff", "#cfe3ff"],
    form: "#e3eeff",
  },
};
