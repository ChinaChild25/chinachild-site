import { COURSE_PACKAGES } from "@/lib/course-packages";

export type HskCenter = {
  /** Name as the subject of «экзамен принимает…» */
  name: string;
  /** Official page of the centre where the exam is confirmed */
  url: string;
};

export type CityData = {
  slug: string;
  name: string;
  /** Genitive form for "in [city]" — for Russian declension in titles */
  inCity: string;
  /** Where the user lives — used in body copy */
  ofCity: string;
  /** Russian region name for PostalAddress.addressRegion */
  region: string;
  /** Wikipedia link for sameAs / areaServed */
  wikipedia: string;
  /** Time zone hint shown in body */
  timezone: string;
  /** Hours ahead of Moscow: local lesson and contact hours are counted from it */
  mskOffset: number;
  /** Centres whose own site confirms they hold HSK. Empty when none does —
   *  the page then points to chinesetest.cn instead of naming a place. */
  hskCenters: readonly HskCenter[];
  /** Nearby places, with the preposition («в Кудрово, Мурино и Колпино») */
  nearby: string;
  /** Whether the school's licence specifically applies to this region */
  licensedRegion: boolean;
  /** What the city picture shows */
  imageAlt: string;
  /** Paragraphs that are true for this city only — they keep the pages from
   *  being copies of each other */
  about: readonly string[];
  /** Unique meta description per city (140-158 chars). Keeps each city page
   *  distinguishable in SERP — avoids near-duplicate description signal that
   *  hurts Яндекс ranking for geo-clusters. */
  metaDescription: string;
};

const PRICE_FROM = `от ${COURSE_PACKAGES.introduction.priceLabel}`;

const MOSCOW_HSK_CENTERS: readonly HskCenter[] = [
  { name: "Центр «Хуамин»", url: "https://hmct.ru/" },
  { name: "Институт Конфуция РГГУ", url: "https://confucius-institute.ru/" },
];

export const cities: CityData[] = [
  {
    slug: "moscow",
    name: "Москва",
    inCity: "в Москве",
    ofCity: "Москвы",
    region: "Москва",
    wikipedia: "https://ru.wikipedia.org/wiki/Москва",
    timezone: "Московское время (MSK / UTC+3)",
    mskOffset: 0,
    hskCenters: MOSCOW_HSK_CENTERS,
    nearby: "в Балашихе, Химках, Реутове, Зеленограде, Троицке и Новой Москве",
    imageAlt: "Москва: Спасская башня Кремля",
    licensedRegion: true,
    about: [
      "Очных курсов китайского в Москве много, но к цене урока добавляется дорога: из Зеленограда, Балашихи или Троицка поездка в центр и обратно легко занимает больше времени, чем само занятие. Онлайн-урок открывается в браузере, а после каждого занятия в личный кабинет приходит отчёт: что получилось и что повторить.",
      "Школа работает по лицензии Департамента образования и науки города Москвы. Поэтому при наличии права часть оплаты можно вернуть через социальный налоговый вычет: до 19 500 ₽ за своё обучение и до 14 300 ₽ за обучение каждого ребёнка.",
    ],
    metaDescription: `Курсы китайского языка в Москве онлайн: с нуля, для взрослых и детей от 7 лет. Лицензия Москвы, группы до 5 человек, ${PRICE_FROM}, пробный урок бесплатно.`,
  },
  {
    slug: "saint-petersburg",
    name: "Санкт-Петербург",
    inCity: "в Санкт-Петербурге",
    ofCity: "Санкт-Петербурга",
    region: "Санкт-Петербург",
    wikipedia: "https://ru.wikipedia.org/wiki/Санкт-Петербург",
    timezone: "Московское время (MSK / UTC+3)",
    mskOffset: 0,
    hskCenters: [
      {
        name: "Центр языкового тестирования СПбГУ",
        url: "https://testingcenter.spbu.ru/",
      },
    ],
    nearby: "в Кудрово, Мурино, Девяткино, Шушарах и Колпино",
    imageAlt: "Санкт-Петербург: башня Адмиралтейства со шпилем и корабликом",
    licensedRegion: false,
    about: [
      "Начать курсы китайского в СПб можно с нуля: школьники, студенты и взрослые выбирают время после учёбы или работы. Закладывать дорогу в центр из Кудрово, Мурино или Колпино не нужно, поэтому вечернее занятие действительно помещается в вечер.",
      "Одна из преподавателей школы, востоковед и автор учебных пособий Милена-Мария Карлова, живёт в Санкт-Петербурге и ведёт уроки дистанционно. Она занимается со школьниками, в том числе по программе их школы, со студентами и со взрослыми с нуля.",
    ],
    metaDescription: `Курсы китайского языка в СПб онлайн: с нуля, для взрослых и детей от 7 лет, подготовка к HSK. Группы до 5 человек, ${PRICE_FROM}, бесплатный пробный урок.`,
  },
  {
    slug: "kazan",
    name: "Казань",
    inCity: "в Казани",
    ofCity: "Казани",
    region: "Республика Татарстан",
    wikipedia: "https://ru.wikipedia.org/wiki/Казань",
    timezone: "Московское время (MSK / UTC+3)",
    mskOffset: 0,
    hskCenters: [],
    nearby: "в Зеленодольске, Иннополисе и Высокогорском районе",
    imageAlt: "Казань: башня Сююмбике",
    licensedRegion: false,
    about: [
      "В Казани работают Генеральное консульство КНР и Институт Конфуция при Казанском федеральном университете: о культурных событиях и университетских курсах узнавайте у них. ChinaChild — другой формат: частная онлайн-школа с группами до 5 человек и индивидуальными уроками.",
      "Китайский для школьников и для взрослых мы ведём отдельно. Ребёнку важны короткие активности и устная практика, взрослому — разговорные ситуации, работа и поездки. Кто будет учиться, уточняем на пробном уроке и под это подбираем преподавателя.",
    ],
    metaDescription: `Курсы китайского языка в Казани онлайн: школьникам и взрослым с нуля. Группы до 5 человек или индивидуально, ${PRICE_FROM}, пробный урок бесплатно.`,
  },
  {
    slug: "ekaterinburg",
    name: "Екатеринбург",
    inCity: "в Екатеринбурге",
    ofCity: "Екатеринбурга",
    region: "Свердловская область",
    wikipedia: "https://ru.wikipedia.org/wiki/Екатеринбург",
    timezone: "Екатеринбургское время (UTC+5)",
    mskOffset: 2,
    hskCenters: [],
    nearby: "в Верхней Пышме, Берёзовском и Среднеуральске",
    imageAlt: "Екатеринбург: цирк с решётчатым куполом",
    licensedRegion: false,
    about: [
      "Обучение китайскому языку в Екатеринбурге часто ищут с нуля — для себя или для ребёнка. Начинаем одинаково: четыре тона, пиньинь, первые фразы и только потом иероглифы. Дальше взрослая и детская программы расходятся по темам и темпу.",
      "В городе есть Генеральное консульство КНР, а уральские предприятия работают с китайскими поставщиками. Если язык нужен для переписки и переговоров, скажите об этом на пробном уроке: лексику подберём под вашу работу.",
    ],
    metaDescription: `Обучение китайскому языку в Екатеринбурге онлайн: с нуля, взрослым и детям, по местному времени. Группы до 5 человек, ${PRICE_FROM}, пробный урок бесплатно.`,
  },
  {
    slug: "novosibirsk",
    name: "Новосибирск",
    inCity: "в Новосибирске",
    ofCity: "Новосибирска",
    region: "Новосибирская область",
    wikipedia: "https://ru.wikipedia.org/wiki/Новосибирск",
    timezone: "Новосибирское время (UTC+7)",
    mskOffset: 4,
    hskCenters: [
      { name: "Институт Конфуция НГТУ", url: "https://confucius.nstu.ru/" },
    ],
    nearby: "в Бердске, Искитиме, Краснообске и Кольцово",
    imageAlt: "Новосибирск: театр оперы и балета",
    licensedRegion: false,
    about: [
      "Новосибирск живёт почти в одном времени с Китаем: разница с Пекином — всего час. Поэтому урок с носителем языка легко поставить на вечер, а собеседники и партнёры в Китае на связи в ваши рабочие часы.",
      "Жителям Бердска, Кольцово и Краснообска не нужно ездить на курсы в город: программа, преподаватели и цена онлайн одинаковые. Нужны компьютер или планшет, наушники и стабильный интернет.",
    ],
    metaDescription: `Курсы китайского языка в Новосибирске онлайн: местное время, преподаватель из Китая, группы до 5 человек. С нуля и к HSK, ${PRICE_FROM}, бесплатный пробный урок.`,
  },
  {
    slug: "krasnodar",
    name: "Краснодар",
    inCity: "в Краснодаре",
    ofCity: "Краснодара",
    region: "Краснодарский край",
    wikipedia: "https://ru.wikipedia.org/wiki/Краснодар",
    timezone: "Московское время (MSK / UTC+3)",
    mskOffset: 0,
    hskCenters: [],
    nearby: "в Динской, Северской, Тимашёвске, Новороссийске и Сочи",
    imageAlt: "Краснодар: стадион «Краснодар»",
    licensedRegion: false,
    about: [
      "В Краснодаре часто ищут не только курсы, но и репетитора по китайскому языку: для ребёнка, перед школьным или вступительным экзаменом. Для этого есть индивидуальный модуль: на пробном уроке преподаватель проверяет уровень, а затем предлагает план под вашу цель и срок. Школьникам помогаем и с программой их школы.",
      "Онлайн удобен и тем, кто живёт в крае: ездить на занятия из Динской, Новороссийска или Сочи не придётся. В онлайн-группе занимаются из разных городов, поэтому подходящий уровень и время найти проще, чем в одном районе.",
    ],
    metaDescription: `Курсы китайского языка в Краснодаре онлайн и репетитор 1 на 1: с нуля, детям от 7 лет и взрослым. Группы до 5 человек, ${PRICE_FROM}, бесплатный пробный урок.`,
  },
  {
    slug: "rostov-on-don",
    name: "Ростов-на-Дону",
    inCity: "в Ростове-на-Дону",
    ofCity: "Ростова-на-Дону",
    region: "Ростовская область",
    wikipedia: "https://ru.wikipedia.org/wiki/Ростов-на-Дону",
    timezone: "Московское время (MSK / UTC+3)",
    mskOffset: 0,
    hskCenters: [],
    nearby: "в Аксае, Батайске, Азове и Таганроге",
    imageAlt: "Ростов-на-Дону: театр драмы имени Горького в форме трактора",
    licensedRegion: false,
    about: [
      "Курсы китайского в Ростове удобно сравнивать по двум вещам: размеру группы и цене одного занятия. У нас в группе не больше 5 человек, а все цены открыты на этой странице: без подписки и автоматического списания.",
      "Школьники из Ростова, Аксая и Батайска занимаются после уроков, взрослые — вечером или в выходные. Если время группы не подходит, есть индивидуальный модуль со своим расписанием и самостоятельный курс, который можно проходить в любой час.",
    ],
    metaDescription: `Курсы китайского языка в Ростове-на-Дону онлайн: школьникам и взрослым с нуля. Группы до 5 человек, цены ${PRICE_FROM}, бесплатный пробный урок.`,
  },
  {
    slug: "vladivostok",
    name: "Владивосток",
    inCity: "во Владивостоке",
    ofCity: "Владивостока",
    region: "Приморский край",
    wikipedia: "https://ru.wikipedia.org/wiki/Владивосток",
    timezone: "Владивостокское время (UTC+10)",
    mskOffset: 7,
    hskCenters: [
      { name: "Институт Конфуция ДВФУ", url: "https://confucius.dvfu.ru/" },
    ],
    nearby: "в Артёме, Уссурийске и Находке",
    imageAlt: "Владивосток: Токаревский маяк",
    licensedRegion: false,
    about: [
      "Китайский язык во Владивостоке нужен не только для экзамена: граница рядом, в городе работает Генеральное консульство КНР, а торговля, перевозки и туризм Приморья связаны с Китаем. Поэтому с первых занятий уделяем время живой речи: познакомиться, спросить цену, договориться о встрече.",
      "Владивосток опережает Пекин на два часа, и это удобно для уроков с носителем языка: ваш вечер приходится на конец рабочего дня в Китае.",
    ],
    metaDescription: `Китайский язык во Владивостоке: онлайн-курсы, преподаватель из Китая, группы до 5 человек. С нуля и к HSK, ${PRICE_FROM}, бесплатный пробный урок.`,
  },
];

export function getCityBySlug(slug: string): CityData | null {
  return cities.find((c) => c.slug === slug) ?? null;
}

export function getCitySlugs(): string[] {
  return cities.map((c) => c.slug);
}

const BEIJING_AHEAD_OF_MOSCOW = 5;

/** Clock time when Moscow shows `mskHour`, shifted by `offset` hours. */
function clock(mskHour: number, offset: number): string {
  return `${String((mskHour + offset + 24) % 24).padStart(2, "0")}:00`;
}

/** What an evening lesson and the school's contact hours mean on the local clock. */
export function describeCityTime(city: CityData): { lesson: string; contact: string } {
  const eveningInMoscow = 19 - city.mskOffset;
  const beijing = clock(eveningInMoscow, BEIJING_AHEAD_OF_MOSCOW);
  if (city.mskOffset === 0) {
    return {
      lesson: `Время московское, поэтому расписание пересчитывать не нужно. Когда у вас 19:00, в Пекине полночь, поэтому занятия с преподавателем из Китая удобнее ставить на утро или день.`,
      contact: "Заявки обрабатываем ежедневно с 09:00 до 21:00.",
    };
  }
  return {
    lesson: `Урок в 19:00 по местному времени — это ${clock(eveningInMoscow, 0)} в Москве и ${beijing} в Пекине. Расписание подбираем под ваш часовой пояс.`,
    contact: `Заявки обрабатываем ежедневно с 09:00 до 21:00 МСК, ${city.inCity} это с ${clock(9, city.mskOffset)} до ${clock(21, city.mskOffset)}.`,
  };
}
