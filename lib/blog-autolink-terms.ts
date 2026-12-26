/**
 * Rules for automatic links in article text: which wording leads to which page.
 * Kept apart from the React part so tests can read them.
 */
export type AutolinkTerm = {
  match: RegExp;
  href: string;
};

// Order matters: the first rule that matches a piece of text wins, so narrow
// wordings stand above general ones and course pages above glossary terms.
const RULES: AutolinkTerm[] = [
  // Course pages — one wording family per page, the narrow ones first
  { match: /(курс[а-яё]*\s+)?китайск(ий|ого)(\s+язык[а]?)?\s+для\s+(детей|школьников|подростков)/i, href: "/courses/chinese-for-kids" },
  { match: /(курс[а-яё]*\s+)?китайск(ий|ого)(\s+язык[а]?)?\s+для\s+взрослых/i, href: "/courses/chinese-for-adults" },
  { match: /(бизнес-|корпоративн[а-яё]+\s+|делов[а-яё]+\s+)китайск(ий|ого|ому|им)\b/i, href: "/courses/business-chinese" },
  { match: /подготовк[а-яё]+\s+к\s+HSK\b|курс[а-яё]*\s+HSK\b/i, href: "/courses/hsk-preparation" },
  { match: /онлайн-курс[а-яё]*\s+китайского(\s+языка)?|курс[а-яё]*\s+китайского(\s+языка)?\s+онлайн|курс[а-яё]*\s+(ChinaChild|с\s+нуля)/i, href: "/courses/online-chinese" },
  { match: /репетитор[а-яё]*\s+(китайского|по\s+китайскому)(\s+язык[ау])?/i, href: "/repetitor-kitayskogo" },
  { match: /онлайн-школ[а-яё]+\s+(китайского(\s+языка)?|ChinaChild)/i, href: "/" },
  { match: /курс[а-яё]*\s+(китайского(\s+языка)?\s+)?в\s+Москве/i, href: "/cities/moscow" },
  // «Полный» and «Практический курс китайского языка» are textbooks.
  { match: /(?<!(полный|практический)\s+)курс[а-яё]*\s+китайского(\s+языка)?|обучени[а-яё]+\s+китайскому(\s+языку)?/i, href: "/courses" },
  { match: /корпоративн[а-яё]+\s+(обучени[а-яё]+|курс[а-яё]*|программ[а-яё]*)/i, href: "/corporate" },
  { match: /бесплатн(ое|ый)\s+(пробное|тест)|пробн(ое|ый)\s+урок/i, href: "/free-trial" },
  { match: /(методик[аиу]|программ[аеу])\s+ChinaChild/i, href: "/methodology" },
  { match: /преподавател[ия]\s+школы/i, href: "/team" },
  { match: /приложени[а-яё]+\s+ChinaChild/i, href: "/app" },
  { match: /отзыв[ыи]\s+учеников/i, href: "/reviews" },
  // The price of learning only: a price in a shop or of an exam is not ours.
  { match: /(цен|стоимост|тариф)[а-яё]*\s+(курс|заняти|урок|модул|школ)[а-яё]*/i, href: "/price" },
  { match: /мини-групп[аеу]\s+(vs|или\s+индивидуально)|групп[аеу]\s+или\s+индивидуально/i, href: "/compare/mini-group-vs-individual" },
  { match: /китайск(ий|ого)(\s+язык[а]?)?\s+с\s+нуля|для\s+начинающих/i, href: "/learn/beginners" },
  // City pages
  { match: /Санкт-Петербург[а-я]*|СПб\b/i, href: "/cities/saint-petersburg" },
  { match: /Казан(ь|и|ью)\b/i, href: "/cities/kazan" },
  { match: /Екатеринбург[а-я]*/i, href: "/cities/ekaterinburg" },
  { match: /Новосибирск(а|е|ом)?\b/i, href: "/cities/novosibirsk" },
  { match: /Краснодар(а|е|ом)?\b/i, href: "/cities/krasnodar" },
  { match: /Ростов(а|е|ом)?(-на-Дону)?\b/i, href: "/cities/rostov-on-don" },
  { match: /Владивосток(а|е|ом)?\b/i, href: "/cities/vladivostok" },
  // HSK level pages — specific levels go to dedicated landings
  { match: /\bHSK\s*1\b(?!\.\d)/i, href: "/hsk/hsk-1" },
  { match: /\bHSK\s*2\b(?!\.\d)/i, href: "/hsk/hsk-2" },
  { match: /\bHSK\s*3\b(?!\.\d)/i, href: "/hsk/hsk-3" },
  { match: /\bHSK\s*4\b(?!\.\d)/i, href: "/hsk/hsk-4" },
  { match: /\bHSK\s*5\b(?!\.\d)/i, href: "/hsk/hsk-5" },
  { match: /\bHSK\s*6\b(?!\.\d)/i, href: "/hsk/hsk-6" },
  // Glossary anchors — informational lane
  { match: /\bпиньинь\b/i, href: "/glossary/pinyin" },
  { match: /\bпутунхуа\b/i, href: "/glossary/putonghua" },
  { match: /\b(тон[ыа]?|четыре\s+тона)\b/i, href: "/glossary/tony" },
  { match: /\b(иероглиф[а-я]*|ханьцзы)\b/i, href: "/glossary/ieroglify" },
  { match: /\b(радикал[а-я]*|ключ\s+иероглифа)\b/i, href: "/glossary/radikaly" },
  { match: /\bэризац[а-я]*\b/i, href: "/glossary/erhua" },
  { match: /\bHSKK\b/i, href: "/glossary/hskk" },
  { match: /\bкаллиграф[а-я]*\b/i, href: "/glossary/kalligrafiya" },
  {
    match: /\b(упрощ[её]нн[а-я]*|традиционн[а-я]*)\s+иероглиф/i,
    href: "/glossary/simplified-vs-traditional",
  },
  { match: /\bмандарин\b/i, href: "/glossary/mandarin" },
  { match: /\bкантонск[а-я]*\b/i, href: "/glossary/cantonese" },
  { match: /\b(тайваньск[а-я]*\s+(путунхуа|мандарин|китайск)|G(uó|uo)y(ǔ|u))\b/i, href: "/glossary/taiwan-mandarin" },
  { match: /\b(чэнъюй|идиом[а-я]*\s+китайск)/i, href: "/glossary/chengyu" },
  // Modern China platforms & culture (new glossary terms)
  { match: /\bWeChat\b|\b(вичат|вэйсинь|微信)/i, href: "/glossary/wechat" },
  { match: /\bхунбао\b|\bкрасн[а-я]+\s+конверт/i, href: "/glossary/hong-bao" },
  { match: /\b(чуньцзе|китайск[а-я]+\s+нов[а-я]+\s+год|春节)\b/i, href: "/glossary/chun-jie" },
  // Grammar & writing (new glossary terms)
  { match: /\bчаст[ия]ц[аеу]\s+了\b/i, href: "/glossary/le-particle" },
  { match: /\bконструкци[а-я]+\s+с\s+把\b|\b把-конструкци/i, href: "/glossary/ba-construction" },
  { match: /\bконструкци[а-я]+\s+是…?的\b|\bвыделительн[а-я]+\s+конструкци/i, href: "/glossary/shi-de" },
  { match: /\bсч[её]тн[а-я]+\s+слов/i, href: "/glossary/liangci" },
  { match: /\bграфем[а-я]*\s+канси|\bграфем[а-я]+\s+иероглиф/i, href: "/glossary/bushou" },
  { match: /\b(черт[а-я]+\s+иероглиф|笔画|порядок\s+написани[а-я]+\s+иероглиф)/i, href: "/glossary/bihua" },
  { match: /\b(инициал[а-я]+\s+и\s+финал[а-я]+|声母|韵母)/i, href: "/glossary/shengmu-yunmu" },
  { match: /\b(шесть\s+категори[а-я]+\s+иероглиф|六书|liushu)/i, href: "/glossary/liushu" },
  // Tools (new glossary terms)
  { match: /\bPleco\b/, href: "/glossary/pleco" },
  { match: /\b[AА]nki\b/, href: "/glossary/anki-chinese" },
  // HSK 3.0 — the new test version
  { match: /\bHSK\s*3\.0|нов[а-я]+\s+HSK|HSK\s+(?:3\.0|3-0)/i, href: "/glossary/hsk-3-0" },
  { match: /\b(система\s+)?палладий|палладиц/i, href: "/glossary/palladiy" },
  {
    match: /\bинститут[а-я]*\s+Конфуци/i,
    href: "/glossary/confucius-institute",
  },
  // Plain HSK as a defined term — only after specific HSK course/level matches above
  { match: /\bэкзамен[а-я]*\s+HSK\b/i, href: "/glossary/hsk" },

  // ----- Blog cross-links (topical cluster) -----
  // Связываем статьи между собой, чтобы Яндекс/Google видели плотный кластер
  // по теме «китайский для начинающих». Каждая статья линкуется на 1-2 другие
  // через характерные для неё формулировки. Идём ПОСЛЕ glossary/landing —
  // если в тексте уже найден более коммерчески ценный матч, он выиграет.
  {
    match: /\b(пиньинь\s+за\s+7\s+дней|выучить\s+пиньинь\s+за\s+неделю|пиньинь\s+с\s+нуля)\b/i,
    href: "/blog/pinyin-uchim-za-7-dney",
  },
  {
    match: /\b(подготовк[аеи]\s+к\s+HSK\s*1\s+за\s+3\s+мес|план\s+на\s+12\s+недел|HSK\s*1\s+за\s+три\s+месяца)/i,
    href: "/blog/podgotovka-k-hsk-1-za-3-mesyatsa",
  },
  {
    match: /\b(как\s+поставить\s+(тоны|произношение)|постановк[аеи]\s+произношения)\b/i,
    href: "/blog/how-to-set-chinese-pronunciation-tones",
  },
  {
    match: /\b(уровн[ия]\s+HSK\s+(?:1[-–]6|от\s+1\s+до\s+6|объяснени|сравнени))/i,
    href: "/blog/hsk-levels-explained",
  },
  {
    match: /\b(основы\s+грамматик[аи]\s+китайского|грамматик[аи]\s+китайского\s+с\s+нуля)\b/i,
    href: "/blog/chinese-grammar-basics",
  },
  {
    match: /\b(где\s+сдать\s+HSK|центр[ыа]?\s+сдач[аи]\s+HSK)\b/i,
    href: "/blog/gde-sdat-hsk-v-rossii-2026",
  },
  {
    match: /\b(сколько\s+времени\s+(нужно\s+)?учить\s+китайский|за\s+сколько\s+можно\s+выучить\s+китайский)\b/i,
    href: "/blog/how-long-to-learn-chinese",
  },
  {
    match: /\b(с\s+какого\s+возраста\s+учить\s+китайский|во\s+сколько\s+лет\s+начинать\s+китайский|китайский\s+для\s+детей\s+с\s+какого\s+возраста)\b/i,
    href: "/blog/s-kakogo-vozrasta-uchit-kitayskiy",
  },
  {
    match: /\b(как\s+(выучить|изучать)\s+китайский\s+с\s+нуля|с\s+чего\s+начать\s+учить\s+китайский)\b/i,
    href: "/blog/how-to-learn-chinese-from-scratch",
  },
  {
    match: /\b(китайский\s+для\s+начинающих\s+(гид|руководство|с\s+нуля))\b/i,
    href: "/blog/chinese-for-beginners-guide",
  },
  {
    match: /\b(налогов[а-я]+\s+вычет|13%\s+вычет|лицензированн[а-я]+\s+школ[аеу]\s+китайск)/i,
    href: "/blog/license-tax-deduction-chinese-school",
  },
];

const LETTER = "[\\p{L}\\p{N}_]";
const NOT_AFTER_LETTER = `(?<!${LETTER})`;
const WORD_EDGE = `(?:${NOT_AFTER_LETTER}(?=${LETTER})|(?<=${LETTER})(?!${LETTER}))`;

/**
 * JavaScript's `\b` knows only Latin letters: next to Cyrillic it never matches,
 * and a rule without it fires inside other words («указаны» → Казань,
 * «сценарий» → цены). Here `\b` means the edge of a word in any alphabet, and
 * every link starts at the beginning of a word and covers its Russian ending.
 */
function onWholeWords({ match, href }: AutolinkTerm): AutolinkTerm {
  const source = match.source.replaceAll("\\b", WORD_EDGE);
  return { href, match: new RegExp(`${NOT_AFTER_LETTER}(?:${source})[а-яё]*`, `${match.flags}u`) };
}

export const AUTOLINK_TERMS: readonly AutolinkTerm[] = RULES.map(onWholeWords);
