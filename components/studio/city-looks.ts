import type { PatternName } from "./patterns";
import type { ToneName } from "./tones";

type CityLook = {
  /** Название города по-китайски, по слогам. Каждый слог записан в voice.ts. */
  name: readonly (readonly [hanzi: string, pinyin: string])[];
  note: string;
  /** Фон, цвет иероглифов, цвет текста. */
  colors: readonly [background: string, hanzi: string, text: string];
  /** 3D-модель здания: размер файла и ширина места под неё в шапке. */
  landmark: { size: readonly [width: number, height: number]; place: string };
  /** Мелкие иероглифы длинного названия не заполняют высокую плиту: высоту задаёт содержимое. */
  compact?: true;
  /** Во сколько раз строка иероглифов длиннее своей колонки: она проходит над низким зданием. */
  over?: number;
  /** Наибольший размер иероглифа, если название короткое. */
  big?: string;
  /** Градиент под шапкой: та же пара цветов, что и у самой шапки. */
  home: ToneName;
  /** Градиент в тёмной теме, если основной цвет пары на чёрном гаснет или буреет. */
  night?: string;
  pattern: readonly [name: PatternName, base: string, mark: string];
  form: string;
  prices?: "pink" | "lime" | "sky";
};

const INK = "#1f1f1f";

/** Как выглядит страница каждого города. Тексты и факты лежат в lib/cities.ts. */
export const CITY_LOOKS: Readonly<Record<string, CityLook>> = {
  moscow: {
    name: [["莫", "mò"], ["斯", "sī"], ["科", "kē"]],
    note: "Так пишут «Москва» по-китайски: Мо-сы-кэ. На картинке Спасская башня.",
    colors: ["#5b45ea", "#cdbeff", "#ffffff"],
    landmark: { size: [700, 2112], place: "19%" },
    home: "violet",
    pattern: ["ton", "#5b45ea", "#cdbeff"],
    form: "#efeaff",
  },
  "saint-petersburg": {
    name: [["圣", "shèng"], ["彼", "bǐ"], ["得", "dé"], ["堡", "bǎo"]],
    note: "Так пишут «Санкт-Петербург» по-китайски: Шэн-би-дэ-бао. 圣 значит «святой», 堡 — «крепость». На картинке Адмиралтейство.",
    colors: ["#cdbeff", "#5b45ea", INK],
    landmark: { size: [900, 1666], place: "30%" },
    home: "violet",
    pattern: ["mi", "#5b45ea", "#cdbeff"],
    form: "#efeaff",
  },
  kazan: {
    name: [["喀", "kā"], ["山", "shān"]],
    note: "Так пишут «Казань» по-китайски: Ка-шань. 山 само по себе значит «гора». На картинке башня Сююмбике.",
    colors: ["#2b3d28", "#d3f56b", "#ffffff"],
    landmark: { size: [820, 1984], place: "24%" },
    big: "290px",
    home: "lime",
    night: "#5f9440",
    pattern: ["shan", "#2b3d28", "#d3f56b"],
    form: "#eef4d9",
  },
  ekaterinburg: {
    name: [["叶", "yè"], ["卡", "kǎ"], ["捷", "jié"], ["琳", "lín"], ["堡", "bǎo"]],
    note: "Так пишут «Екатеринбург» по-китайски: Е-ка-цзе-линь-бао. 堡 значит «крепость». На картинке Екатеринбургский цирк.",
    /* Зелёный взят с конуса под куполом цирка. */
    colors: ["#ffb9ae", "#1f5f47", INK],
    landmark: { size: [1300, 860], place: "43%" },
    compact: true,
    home: "orange",
    night: "#c93a3f",
    pattern: ["hui", "#ff6338", "#ffd9cf"],
    form: "#ffe9e3",
    prices: "lime",
  },
  novosibirsk: {
    name: [["新", "xīn"], ["西", "xī"], ["伯", "bó"], ["利", "lì"], ["亚", "yà"]],
    note: "Так пишут «Новосибирск» по-китайски: Синь-си-бо-ли-я, «новая Сибирь». На картинке оперный театр.",
    colors: ["#d3f56b", "#2b3d28", INK],
    landmark: { size: [1400, 795], place: "48%" },
    compact: true,
    home: "lime",
    night: "#5f9440",
    pattern: ["ren", "#2b3d28", "#d3f56b"],
    form: "#eef4d9",
  },
  krasnodar: {
    name: [["克", "kè"], ["拉", "lā"], ["斯", "sī"], ["诺", "nuò"], ["达", "dá"], ["尔", "ěr"]],
    note: "Так пишут «Краснодар» по-китайски: Кэ-ла-сы-но-да-эр. На картинке стадион «Краснодар».",
    colors: ["#ff6338", "#ffffff", INK],
    landmark: { size: [1500, 397], place: "42%" },
    compact: true,
    over: 1.4,
    home: "orange",
    night: "#ff5a4a",
    pattern: ["hui", "#ff6338", "#ffd9cf"],
    form: "#ffe9e3",
  },
  "rostov-on-don": {
    name: [["顿", "dùn"], ["河", "hé"], ["畔", "pàn"], ["罗", "luó"], ["斯", "sī"], ["托", "tuō"], ["夫", "fū"]],
    note: "Так пишут «Ростов-на-Дону» по-китайски: Дунь-хэ-пань Ло-сы-то-фу, «Ростов на берегу Дона». На картинке театр Горького.",
    colors: ["#1f5bff", "#ffffff", "#ffffff"],
    landmark: { size: [1500, 676], place: "48%" },
    compact: true,
    home: "blue",
    pattern: ["mi", "#1f5bff", "#cfe3ff"],
    form: "#e3eeff",
  },
  vladivostok: {
    name: [["符", "fú"], ["拉", "lā"], ["迪", "dí"], ["沃", "wò"], ["斯", "sī"], ["托", "tuō"], ["克", "kè"]],
    note: "Так пишут «Владивосток» по-китайски: Фу-ла-ди-во-сы-то-кэ. На картинке Токаревский маяк.",
    colors: ["#cfe3ff", "#1f5bff", INK],
    landmark: { size: [403, 1442], place: "13%" },
    compact: true,
    home: "blue",
    pattern: ["shan", "#1f5bff", "#cfe3ff"],
    form: "#e3eeff",
  },
};
