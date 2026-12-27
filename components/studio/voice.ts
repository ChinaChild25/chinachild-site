// Записанный голос школы для страниц студии: слово → файл в /public/audio/studio.
// Слова из словаря школы взяты готовыми, остальные записаны тем же голосом.
// Нет записи — кнопка молчит: голос браузера не используем.
const VOICE: Readonly<Record<string, string>> = {
  "火": "v00",
  "山": "v01",
  "木": "v02",
  "玩": "v03",
  "克": "v04",
  "拉": "v05",
  "斯": "v06",
  "诺": "v07",
  "达": "v08",
  "尔": "v09",
  "我": "v10",
  "想": "v11",
  "买": "v12",
  "一张": "v13",
  "去北京的": "v14",
  "火车票": "v15",
  "水": "v16",
  "你好": "v17",
  "茶": "v18",
  "订单": "v19",
  "供应商": "v20",
  "价格": "v21",
  "发货": "v22",
  "合同": "v23",
  "样品": "v24",
  "折扣": "v25",
  "质量": "v26",
  "付款": "v27",
  "期限": "v28",
  "数量": "v29",
  "投诉": "v30",
  "这个产品的价格是多少？": "v31",
  "能不能给我们一些折扣？": "v32",
  "请先发样品，确认质量。": "v33",
  "什么时候可以发货？": "v34",
  "你好，我叫李明。": "v35",
  "我家有三口人。": "v36",
  "我今天去学校。": "v37",
  "请给我一杯茶。": "v38",
  "今天比昨天冷。": "v39",
  "我觉得这个电影很有意思。": "v40",
  "说": "v41",
  "考": "v42",
  "商": "v43",
  "妈": "ma1",
  "麻": "ma2",
  "马": "ma3",
  "骂": "ma4",
  "莫": "v44",
  "科": "v45",
  "圣": "v46",
  "彼": "v47",
  "得": "v48",
  "堡": "v49",
  "喀": "v50",
  "叶": "v51",
  "卡": "v52",
  "捷": "v53",
  "琳": "v54",
  "新": "v55",
  "西": "v56",
  "伯": "v57",
  "利": "v58",
  "亚": "v59",
  "顿": "v60",
  "河": "v61",
  "畔": "v62",
  "罗": "v63",
  "托": "v64",
  "夫": "v65",
  "符": "v66",
  "迪": "v67",
  "沃": "v68",
  "咖啡": "v69",
};

const STOP_EVENT = "chinachild:audio:stop";
let current: HTMLAudioElement | null = null;

export const hasVoice = (text: string): boolean => text in VOICE;

/** Plays the recording of a word or phrase; any other clip on the page stops.
 *  The pressed element carries `data-playing` while the clip sounds. */
export function say(text: string, source?: HTMLElement): void {
  const file = VOICE[text];
  if (!file) return;
  window.dispatchEvent(new CustomEvent(STOP_EVENT, { detail: { id: "studio" } }));
  current?.pause();
  const clip = new Audio(`/audio/studio/${file}.mp3`);
  current = clip;
  if (source) {
    const stop = () => source.removeAttribute("data-playing");
    source.setAttribute("data-playing", "");
    clip.addEventListener("ended", stop);
    clip.addEventListener("pause", stop);
    clip.addEventListener("error", stop);
    void clip.play().catch(stop);
    return;
  }
  void clip.play().catch(() => undefined);
}
