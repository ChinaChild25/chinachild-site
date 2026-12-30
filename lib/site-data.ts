import {
  absoluteUrl,
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
  YANDEX_BUSINESS_REVIEWS_URL,
} from "@/lib/site-config";
import { COURSE_PACKAGES } from "@/lib/course-packages";

export type AudienceSegment = {
  title: string;
  href: string;
  audience: string;
  badge: string;
  description: string;
  outcomes: string[];
  accent: "violet" | "cream" | "lime" | "sky";
};

export type Course = {
  slug: string;
  title: string;
  href: string;
  level: string;
  duration: string;
  format: string;
  price: string;
  priceValue?: string;
  description: string;
  audience: string;
  outcome: string;
  /** Skills/topics taught — surfaces in Google Course Carousel */
  teaches?: string[];
  /** Required prior knowledge */
  prerequisites?: string;
  /** Credential awarded after completion */
  credentialAwarded?: string;
  /** ISO 8601 duration (e.g. "PT80H" for 80 lessons of 1h) */
  timeRequiredIso?: string;
  /** Slug of the lead instructor (resolves to teacher Person via @id) */
  instructorSlug?: string;
};

export type TeacherCertificate = {
  /** Путь в /public, например /team/certificates/zhao-li-bachelor-harbin.webp */
  src: string;
  /** Краткое название для schema.org (диплом бакалавра, диплом магистра…) */
  name: string;
  alt: string;
  caption?: string;
  title?: string;
  width?: number;
  height?: number;
};

export type Teacher = {
  slug: string;
  name: string;
  displayName?: string;
  location?: string;
  subject?: string;
  /** Имя в дательном падеже («Записаться к …»). Без этого поля
   *  теряются окончания: «к Милена» вместо «к Милене». */
  firstNameDative: string;
  specialization: string;
  experience: string;
  credentials: string;
  image: string;
  /** Длинный alt — для SEO/E-E-A-T и доступности (рендерится в <img alt>). */
  imageAlt?: string;
  /** Tooltip — короткий title по hover. */
  imageTitle?: string;
  /** Long-form bio shown on the dedicated /team/[slug] page */
  bio?: string;
  profileArticle?: string[];
  worksWith?: string[];
  educationTimeline?: string[];
  /** Сканы дипломов и сертификатов — файлы в /public/team/certificates/ */
  certificates?: TeacherCertificate[];
  /** Topics the teacher is an authority on — fed into Person.knowsAbout */
  knowsAbout?: string[];
  /** External profile URLs — fed into Person.sameAs (E-E-A-T signal) */
  sameAs?: string[];
  /** Job title/role for Person.jobTitle */
  jobTitle?: string;
  /** Education entry, fed into Person.alumniOf */
  alumniOf?: string;
};

export type ReviewSource =
  | "site-form"
  | "yandex-maps"
  | "2gis"
  | "telegram"
  | "vk"
  | "email"
  | "google-business"
  | "zoon"
  | "other";

export const REVIEW_SOURCE_LABELS: Record<ReviewSource, string> = {
  "site-form": "Форма обратной связи на сайте",
  "yandex-maps": "Яндекс.Карты",
  "2gis": "2GIS",
  telegram: "Telegram",
  vk: "ВКонтакте",
  email: "Email",
  "google-business": "Google Business Profile",
  zoon: "Zoon",
  other: "Сторонний источник",
};

export type Review = {
  author: string;
  result: string;
  body: string;
  image: string;
  /** ISO 8601, например "2026-03-15". Передаётся в schema.org Review#datePublished. */
  date?: string;
  /** Откуда получен отзыв. Влияет на schema.org publisher и подпись в UI. */
  source?: ReviewSource;
  /** Рейтинг 1–5 (по умолчанию 5). Передаётся в reviewRating.ratingValue. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Прямой URL первичного отзыва, если опубликован на стороннем ресурсе. */
  verifyUrl?: string;
  /** Slug курса, на котором учился ученик (для фильтрации /reviews по курсам). */
  course?: string;
};

export type PricingTier = {
  title: string;
  price: string;
  regularPrice?: string;
  priceNote?: string;
  cta?: { label: string; href: string };
  /** Pill label above the title (e.g. «Самостоятельная практика»). */
  badge: string;
  /** Lead paragraph shown on the front face of the flip card. */
  description: string;
  featured?: boolean;
  /** Bullet list revealed on the back face when the card flips. */
  features: string[];
  /** 3D illustration shown on the front face. */
  image: { src: string; alt: string; width: number; height: number };
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const socialProof = {
  students: "Лицензия Москвы",
  rating: "Программа HSK 1–2",
  since: "Опыт преподавателей 10+ лет",
};

export const audienceSegments: AudienceSegment[] = [
  {
    title: "Детям от 7 лет",
    href: "/courses/chinese-for-kids",
    audience: "Младшим школьникам и подросткам",
    badge: "7+",
    description:
      "Программа подстраивается под возраст ребёнка: игровой старт для младших школьников, живая речь и HSK 1–2 для подростков.",
    outcomes: ["Говорит базовые фразы", "Сдаёт HSK 1–2", "Не боится китайских иероглифов"],
    accent: "cream",
  },
  {
    title: "Взрослым с нуля",
    href: "/courses/chinese-for-adults",
    audience: "Без предварительной подготовки",
    badge: "С 0 до HSK 2",
    description:
      "Курс для взрослых без подготовки: фонетика, базовые конструкции, простые диалоги и аутентичные тексты.",
    outcomes: ["Говорит в бытовых ситуациях", "Читает простые тексты", "HSK 2 за 6 месяцев"],
    accent: "violet",
  },
  {
    title: "Подготовка к HSK",
    href: "/courses/hsk-preparation",
    audience: "Все уровни от 1 до 6",
    badge: "HSK 1–6",
    description:
      "Лицензированная программа подготовки к международному экзамену HSK всех уровней — от старта до продвинутого C1.",
    outcomes: ["Сертификат HSK 1–6", "Подготовка к университетам Китая", "Структурированная программа"],
    accent: "sky",
  },
  {
    title: "Группы для бизнеса",
    href: "/courses/business-chinese",
    audience: "Командам и сотрудникам",
    badge: "Корпоративно",
    description:
      "Корпоративная программа HSK 1–2 для сотрудников. Отчётность для HR, закрывающие документы, ЭДО.",
    outcomes: ["Команда выходит на разговорный", "Закрывающие документы", "Учёт прогресса по сотрудникам"],
    accent: "lime",
  },
];

export const benefits = [
  {
    title: "Лицензированная программа HSK 1–2",
    description:
      "Образовательная лицензия выдана департаментом города Москвы. При наличии права можно вернуть до 19 500 ₽ за своё обучение или до 14 300 ₽ за обучение ребёнка.",
  },
  {
    title: "Разговорный уровень за 6 месяцев",
    description:
      "Программа выстроена по международной системе уровней HSK. От фонетики и базовых конструкций до простых диалогов и аутентичных текстов.",
  },
  {
    title: "Мини-группы до 5 человек",
    description:
      "Высокая эффективность усвоения, активная разговорная практика и атмосфера взаимной поддержки. Никакого «вебинара на 100 человек».",
  },
  {
    title: "Преподаватели ЮФУ и ДГТУ",
    description:
      "Команда прошла подготовку в ведущих вузах региона. Опыт индивидуального и группового обучения — более 10 лет.",
  },
  {
    title: "Личный кабинет с отчётами об уроках",
    description:
      "Все лекции, тесты и отчёты об уроках хранятся в личном кабинете. Адаптировано под мобильные устройства — учиться можно с телефона.",
  },
  {
    title: "Дополнительный кэшбэк 5–10%",
    description:
      "Многие банки возвращают часть стоимости за инвестиции в образование. Помогаем подобрать тариф под вашу карту.",
  },
];

export const courses: Course[] = [
  {
    slug: "online-chinese",
    title: "Онлайн-курс китайского с нуля",
    href: "/courses/online-chinese",
    level: "HSK 1–2",
    duration: "80 занятий",
    // The price below is the self-study one, so the entry names every format of the page.
    format: "Онлайн: самостоятельно, мини-группа или индивидуально",
    price: `от ${COURSE_PACKAGES.introduction.priceLabel} за курс`,
    priceValue: String(COURSE_PACKAGES.introduction.priceRub),
    description:
      "Лицензированный курс китайского для детей от 7 лет, подростков, студентов и взрослых. Разговорный уровень и сертификат HSK 2 за 6 месяцев.",
    audience: "Дети от 7 лет, подростки, студенты и взрослые",
    outcome: "Разговорный уровень и сертификат HSK 2 за 6 месяцев.",
    teaches: [
      "Произношение и тоны путунхуа",
      "Пиньинь и базовые иероглифы",
      "Грамматика HSK 1–2",
      "Аудирование и чтение коротких текстов",
      "Разговорные сценарии бытового общения",
    ],
    prerequisites: "Не требуется. Курс рассчитан на старт с нуля.",
    credentialAwarded:
      "Документ о прохождении программы дополнительного профессионального образования. Подготовка к сертификату HSK 2.",
    timeRequiredIso: "PT80H",
    instructorSlug: "anastasia-ponomareva",
  },
  {
    slug: "hsk-preparation",
    title: "Подготовка к HSK 1–6",
    href: "/courses/hsk-preparation",
    level: "HSK 1–6",
    duration: "От 6 месяцев",
    format: "Онлайн, мини-группа или индивидуально",
    price: "от 15 990 ₽",
    priceValue: "15990",
    description:
      "Лицензированная программа подготовки к международному экзамену HSK от уровня 1 до 6. Базовый курс HSK 1–2, далее на платформе.",
    audience: "Дети от 7 лет, подростки, студенты и взрослые",
    outcome: "Сертификат HSK любого уровня от 1 до 6.",
    teaches: [
      "HSK 1: 150 слов, 174 иероглифа",
      "HSK 2: разговорный уровень, 300 слов, 347 иероглифов",
      "HSK 3: самостоятельный пользователь",
      "HSK 4: уровень для университета (1200 слов)",
      "HSK 5–6: продвинутый уровень для магистратуры",
      "Стратегии аудирования, чтения и письма",
    ],
    prerequisites:
      "Для HSK 1 — нет. Для HSK 2+ рекомендуется бесплатный тест на уровень.",
    credentialAwarded: "Подготовка к официальному сертификату HSK любого уровня.",
    timeRequiredIso: "PT240H",
    instructorSlug: "anastasia-erina",
  },
  {
    slug: "chinese-for-kids",
    title: "Китайский для детей от 7 лет",
    href: "/courses/chinese-for-kids",
    level: "HSK 1–2",
    duration: "От 1 месяца",
    format: "Индивидуально или мини-группа",
    price: "от 15 990 ₽",
    priceValue: "15990",
    description:
      "Онлайн-курс для детей от 7 лет и подростков. Индивидуальный модуль — 17 990 ₽ за один месяц и 8 занятий по 60 минут; после него можно отдельно оплатить следующий модуль, автоматического списания нет. Мини-группа — от 15 990 ₽.",
    audience: "Дети от 7 лет и подростки",
    outcome: "Ребёнок получает программу по возрасту, персональный темп, разбор ошибок и сопровождение наставника.",
    teaches: [
      "Постановка тонов и произношения",
      "Иероглифика и пиньинь",
      "Базовая грамматика и диалоги",
      "Подготовка к школьным олимпиадам",
      "Подготовка к HSK 1–2",
    ],
    prerequisites: "Возраст от 7 лет. Предварительная подготовка не требуется.",
    credentialAwarded: "Подготовка к сертификату HSK 1 и HSK 2.",
    timeRequiredIso: "PT60H",
    instructorSlug: "milena-karlova",
  },
  {
    slug: "business-chinese",
    title: "Бизнес-китайский для команд",
    href: "/courses/business-chinese",
    level: "HSK 1–2 (corporate)",
    duration: "От 6 месяцев",
    format: "Корпоративная мини-группа",
    price: "по запросу",
    description:
      "Корпоративное обучение по программе HSK 1–2: переписка с китайскими партнёрами, разговор и работа с документами.",
    audience: "Команды компаний",
    outcome: "Команда выходит на разговорный уровень и работает с китайскими партнёрами.",
    teaches: [
      "Деловая переписка с китайскими партнёрами",
      "Простые переговоры и созвоны",
      "Работа с инвойсами и спецификациями",
      "Отраслевая лексика (e-commerce, импорт, логистика)",
      "Базовая презентация продукта",
    ],
    prerequisites: "Не требуется. Группа стартует с нуля.",
    credentialAwarded:
      "Документ о прохождении программы ДПО + подготовка к HSK 2.",
    timeRequiredIso: "PT80H",
    instructorSlug: "anastasia-erina",
  },
];

export const processSteps = [
  {
    title: "Бесплатный тест на уровень HSK",
    description:
      "25 вопросов с вариантами ответа. По результату подбираем подходящий курс — HSK 1, 2, 3 или 4.",
  },
  {
    title: "Бесплатное пробное занятие",
    description:
      "Знакомитесь со школой, преподавателем и платформой. Оцениваем ваш уровень и ставим цель обучения.",
  },
  {
    title: "Регистрация и доступ к личному кабинету",
    description:
      "В день старта появляется доступ к полному курсу с поддержкой наставников, кураторов и ревьюеров.",
  },
  {
    title: "Занятия и регулярная практика",
    description:
      "Лекции, тесты и отчёты об уроках — в личном кабинете. Домашние задания связаны с темой урока и уходят в обсуждение на занятии.",
  },
];

// Замени этот блок в lib/site-data.ts
// (весь массив export const teachers: Teacher[] = [...])

export const teachers: Teacher[] = [
  {
    slug: "anastasia-ponomareva",
    name: "Анастасия Пономарёва",
    displayName: "Анастасия Пономарёва",
    location: "Работает дистанционно",
    subject: "Китайский и английский язык",
    firstNameDative: "Анастасии",
    specialization: "Китайский и английский язык, HSK 1–2",
    experience: "Преподаватель школы, опыт более 7 лет",
    credentials:
      "Даляньский университет иностранных языков, китайский язык (2019). Южно-Китайский педагогический университет 华南师范大学 (2021–2022). Новосибирский государственный педагогический университет, педагогическое образование с двумя профилями (2023). МИСиС, Communications and International Public Relations (с 2023, 3 года).",
    image: "/team/anastasia-ponomareva-prepodavatel-kitajskogo.webp",
    imageAlt:
      "Анастасия Пономарёва — преподаватель китайского и английского языка, выпускница Даляньского университета иностранных языков, школа ChinaChild",
    imageTitle: "Анастасия Пономарёва, преподаватель китайского языка",
    jobTitle: "Преподаватель китайского и английского языка",
    alumniOf:
      "Даляньский университет иностранных языков, Южно-Китайский педагогический университет (华南师范大学), Новосибирский государственный педагогический университет, МИСиС",
    bio:
      "На занятиях иностранным языком Анастасия создаёт комфортную обстановку для обучения, подбирая индивидуальный подход к каждому ученику — на основе целей и интересов. Уделяет внимание развитию каждого аспекта языка. Есть опыт обучения за границей: училась в Даляньском университете иностранных языков и в Южно-Китайском педагогическом университете 华南师范大学. Постоянно общается с носителями китайского и английского языков, использует современные методы и материалы, разработанные носителями с педагогическим образованием. Преподаёт более 7 лет — с 2019 года ведёт частное репетиторство, в 2021–2022 работала преподавателем английского в МБ НОУ «Лицей № 11», с 2023 года — в онлайн-школе ChinaChild. Ученики успешно сдавали международные экзамены HSK 1 и HSK 2.",
    profileArticle: [
      "Анастасия Пономарёва — преподаватель китайского и английского языка, который умеет спокойно провести ученика через самые тревожные первые недели: пиньинь, тоны, первые иероглифы и страх сказать фразу вслух.",
      "Она училась в Даляньском университете иностранных языков и Южно-Китайском педагогическом университете, продолжила педагогическое образование в России и работает с детьми, подростками и взрослыми. На занятиях Анастасия соединяет методику, живой язык и внимательную обратную связь: ученик понимает не только что исправить, но и почему ошибка возникла.",
      "Её сильная сторона — старт с нуля и подготовка к HSK 1–2. Она помогает поставить произношение, привыкнуть к иероглифике и выстроить регулярный ритм, в котором китайский перестаёт казаться хаотичным набором знаков.",
    ],
    worksWith: [
      "Дети от 7 лет, подростки и взрослые, начинающие китайский с нуля",
      "Ученики, которым нужно поставить тоны и пиньинь без стресса",
      "Подготовка к HSK 1–2",
      "Ученики, которым важны понятные объяснения на русском языке",
    ],
    educationTimeline: [
      "2019 — Даляньский университет иностранных языков, китайский язык",
      "2021–2022 — Южно-Китайский педагогический университет 华南师范大学",
      "2023 — Новосибирский государственный педагогический университет",
    ],
    certificates: [
      {
        src: "/team/certificates/anastasia-ponomareva-hsk-2.webp",
        name: "HSK 2",
        alt: "Сертификат HSK 2 — Анастасия Пономарёва, преподаватель ChinaChild",
        caption: "Международный экзамен HSK, уровень 2",
      },
      {
        src: "/team/certificates/anastasia-ponomareva-diploma.webp",
        name: "Диплом о высшем образовании",
        alt: "Диплом Анастасии Пономарёвой — педагогическое образование, ChinaChild",
        caption: "Высшее педагогическое образование",
      },
    ],
    knowsAbout: [
      "Китайский язык",
      "Английский язык",
      "Подготовка к HSK 1",
      "Подготовка к HSK 2",
      "Методика преподавания иностранных языков",
      "Иероглифический минимум",
      "Тоны путунхуа",
      "Индивидуальный подход в обучении",
    ],
  },
  {
    slug: "anastasia-erina",
    name: "Анастасия Ерина",
    displayName: "Анастасия Ерина",
    location: "Работает дистанционно",
    subject: "Китайский язык",
    firstNameDative: "Анастасии",
    specialization: "Бизнес-китайский, HSK 1–4",
    experience: "Преподаватель китайского языка, опыт с 2016 года",
    credentials:
      "Wuhan University. Wuchang University of Technology (武昌理工学院), 2017–2021. Образование и языковая практика в Китае.",
    image: "/team/anastasia-erina-prepodavatel-kitajskogo.webp",
    imageAlt:
      "Анастасия Ерина — преподаватель китайского языка, магистр Hubei University, сертификат HSK 4, школа ChinaChild",
    imageTitle: "Анастасия Ерина, преподаватель китайского языка",
    jobTitle: "Преподаватель китайского языка",
    alumniOf: "Wuchang University of Technology (武昌理工学院), Hubei University (湖北大学)",
    bio:
      "Анастасия — преподаватель китайского языка с опытом работы с 2016 года. Своё языковое образование она получила непосредственно в Китае: училась в Wuhan University и Wuchang University of Technology (武昌理工学院), что позволило ей глубоко погрузиться в живой язык и культуру страны.",
    profileArticle: [
      "Анастасия — преподаватель китайского языка с опытом работы с 2016 года. Своё языковое образование она получила непосредственно в Китае: училась в Wuhan University и Wuchang University of Technology (武昌理工学院) — одном из ведущих технических университетов провинции Хубэй, — что позволило ей глубоко погрузиться в живой язык и культуру страны.",
      "Обучение в Китае дало Анастасии не только академические знания, но и практическое владение языком в реальной среде — то, что невозможно получить исключительно по учебникам. Этот опыт она передаёт своим ученикам: занятия строятся на актуальном материале, живом общении и практике.",
    ],
    worksWith: [
      "Подростки и взрослые, которым нужен современный живой китайский",
      "Ученики с базой HSK 1–4",
      "Студенты, которым важно понимать язык в реальной среде",
      "Взрослые, изучающие китайский для работы и общения",
    ],
    educationTimeline: [
      "с 2017 — Wuhan University",
      "2017–2021 — Wuchang University of Technology / 武昌理工学院",
    ],
    certificates: [
      {
        src: "/team/certificates/anastasia-erina-hsk-4.webp",
        name: "HSK 4",
        alt: "Сертификат HSK 4 — Анастасия Ерина, преподаватель ChinaChild",
        caption: "Международный экзамен HSK, уровень 4",
      },
    ],
    knowsAbout: [
      "Китайский язык",
      "Бизнес-китайский",
      "HSK 1",
      "HSK 2",
      "HSK 3",
      "HSK 4",
      "Грамматика китайского",
      "Иероглифика",
    ],
  },
  {
    slug: "zhao-li",
    name: "Чжао Ли",
    displayName: "Чжао Ли",
    location: "Китай · Работает дистанционно",
    subject: "Китайский язык (носитель)",
    firstNameDative: "Чжао Ли",
    specialization: "Носитель языка, разговорная практика",
    experience: "Носитель китайского языка, преподаватель школы",
    credentials:
      "Харбинский технологический институт, бакалавр (2012–2016). ННГУ им. Н.И. Лобачевского, экономика, магистр (2018–2020).",
    image: "/team/zhao-li-prepodavatel-kitajskogo.webp",
    imageAlt:
      "Чжао Ли — носитель путунхуа, преподаватель китайского языка, бакалавр и магистр, школа ChinaChild",
    imageTitle: "Чжао Ли, преподаватель-носитель китайского языка",
    jobTitle: "Преподаватель-носитель путунхуа",
    alumniOf: "Харбинский политехнический университет (哈尔滨理工大学), ННГУ им. Н.И. Лобачевского",
    bio:
      "Чжао Ли — носитель китайского языка, живущая в Китае. Она преподавала русский язык китайским ученикам и китайский язык русскоязычным студентам, поэтому хорошо понимает трудности с обеих сторон языкового барьера.",
    profileArticle: [
      "Чжао Ли — носитель китайского языка, живущая в Китае. Её путь в преподавании уникален: получив степень бакалавра в Харбинском технологическом институте, она обучала учеников русскому языку с нуля — прямо в Китае. Затем, продолжив образование в магистратуре Нижегородского государственного университета им. Н.И. Лобачевского в России, она переключилась на обратное: учила русскоязычных студентов китайскому — с нуля.",
      "Этот двойной опыт — «с обеих сторон» языкового барьера — делает Чжао Ли особенно чуткой к трудностям, с которыми сталкиваются начинающие. Она точно понимает, что значит учить язык с нуля, и умеет объяснить самые сложные вещи доступно и без стресса.",
      "Как работает: готовит уроки по учебному плану, на связи с родителями и учениками в рабочее время, отправляет и проверяет домашние задания. Занятия проходят в тихой домашней обстановке, с использованием онлайн-платформ.",
      "Её принципы: не переставать учиться самой, работать на результат, легко находить контакт с детьми, адаптировать материал под каждого ученика и не бояться пробовать новое.",
    ],
    worksWith: [
      "Разговорная практика с носителем путунхуа",
      "Дети и подростки, которым важно привыкнуть к живой китайской речи",
      "Взрослые, которым нужен языковой барьер без стресса",
      "Ученики, которым нужен культурный контекст и естественные фразы",
    ],
    educationTimeline: [
      "2012–2016 — Харбинский технологический институт, бакалавр",
      "2018–2020 — ННГУ им. Лобачевского, экономика, магистр",
    ],
    certificates: [
      {
        src: "/team/certificates/zhao-li-bachelor-harbin.webp",
        name: "Диплом бакалавра",
        alt: "Диплом бакалавра Чжао Ли — Харбинский политехнический университет (哈尔滨理工大学), специальность «русский язык», 2016",
        caption: "Харбинский политехнический университет (哈尔滨理工大学), русский язык, 2016",
      },
      {
        src: "/team/certificates/zhao-li-master-nngu.webp",
        name: "Диплом магистра",
        alt: "Диплом магистра Чжао Ли — ННГУ им. Н.И. Лобачевского, экономика, 2020",
        caption: "ННГУ им. Н.И. Лобачевского, экономика, 2020",
      },
    ],
    knowsAbout: [
      "Путунхуа",
      "Разговорный китайский",
      "Постановка произношения",
      "Тоны китайского",
      "Аудирование",
      "Подготовка к HSK 4+",
      "HSKK",
    ],
  },
  {
    slug: "milena-karlova",
    name: "Милена-Мария Карлова",
    displayName: "Милена-Мария Эдуардовна Карлова",
    location: "Санкт-Петербург · Работает дистанционно",
    subject: "Китайский язык",
    firstNameDative: "Милене-Марии",
    specialization: "Культурология и востоковедение, HSK 1–4",
    experience: "Преподаватель школы, опыт более 13 лет",
    credentials:
      "Русская христианская гуманитарная академия, культуролог-востоковед (2005–2010). Ляонинский педагогический университет 辽宁师范大学 (2022). Опыт преподавания более 13 лет. Сертификат HSK 4.",
    image: "/team/milena-karlova-prepodavatel-kitajskogo.webp",
    imageAlt:
      "Милена-Мария Карлова — преподаватель китайского языка, востоковед, опыт 13 лет, сертификат HSK 4, школа ChinaChild",
    imageTitle: "Милена-Мария Карлова, преподаватель китайского языка",
    jobTitle: "Преподаватель китайского языка, востоковед",
    alumniOf: "Русская христианская гуманитарная академия, Ляонинский педагогический университет (辽宁师范大学)",
    bio:
      "Милена-Мария Эдуардовна — преподаватель китайского языка с 13-летним стажем, автор собственных учебных пособий, самоучителей и словарей. Она окончила факультет востоковедения РХГА и проходила обучение в Ляонинском педагогическом университете.",
    profileArticle: [
      "Милена-Мария Эдуардовна — преподаватель китайского языка с 13-летним стажем, автор собственных учебных пособий, самоучителей и словарей, издающаяся более 10 лет в издательствах «Питер» и «Феникс». Её книги — в открытой продаже и используются учениками по всей России.",
      "Она окончила факультет востоковедения Русской христианской гуманитарной академии (РХГА) по специальности «культуролог-востоковед», а также проходила обучение в Ляонинском педагогическом университете (辽宁师范大学, Китай) — и продолжает повышать квалификацию по сей день. За годы практики Милена-Мария работала фонетистом, вела индивидуальные занятия и большие группы.",
      "Подход: в зависимости от ученика использует разные методики, всегда подстраивается под комфортный темп и стиль обучения. Глубоко увлечена культурами стран Востока — и это делает её уроки живыми и содержательными.",
    ],
    worksWith: [
      "Школьники со 2-го класса — постановка произношения, обучение письму, детские учебники («Весёлый китайский» и др.)",
      "Школьники, изучающие китайский в школе — помощь с программой, устранение пробелов",
      "Студенты вузов — постановка произношения, разбор программы",
      "Взрослые с нуля — основы языка, акцент на аудировании и говорении",
      "Подготовка к HSK 1–4 — ученики успешно сдают экзамены",
    ],
    educationTimeline: [
      "2005–2010 — РХГА, культуролог-востоковед",
      "2022 — 辽宁师范大学 (повышение квалификации)",
    ],
    certificates: [
      {
        src: "/team/certificates/milena-karlova-hsk-4.webp",
        name: "HSK 4",
        alt: "Сертификат HSK 4 — Милена-Мария Карлова, преподаватель ChinaChild",
        caption: "Международный экзамен HSK, уровень 4",
      },
      {
        src: "/team/certificates/milena-karlova-diploma.webp",
        name: "Диплом востоковеда",
        alt: "Диплом Милены-Марии Карловой — культуролог-востоковед, РХГА",
        caption: "РХГА, культуролог-востоковед, 2005–2010",
      },
    ],
    knowsAbout: [
      "Китайский язык",
      "Китайская культура",
      "Востоковедение",
      "HSK 1",
      "HSK 2",
      "HSK 3",
      "HSK 4",
      "Иероглифика",
    ],
  },
];

export const reviews: Review[] = [
  {
    author: "Анча Г.",
    result: "Продолжает обучение",
    body:
      "Специалисты заинтересованы дать ученикам как можно больше материала в довольно короткий срок! Остаюсь довольной и продолжаю обучение.",
    image: "https://avatars.mds.yandex.net/get-yapic/18057972/iZke3VmRmK4xuMTaTTc7tP7Kcs-1/orig",
    course: "online-chinese",
  },
  {
    author: "Оксана Маврина",
    result: "Высокий уровень преподавания",
    body:
      "Замечательная программа подготовки и высокий уровень преподавания, обучение проходит с интересом, увлечённо! Очень удобный Личный кабинет.",
    image: "https://avatars.mds.yandex.net/get-yapic/18057972/urO5iPQQRbCiEApDRyclFQQAMQ-1/orig",
    course: "hsk-preparation",
  },
  {
    author: "Дмитрий Куликов",
    result: "Прошёл курс для начинающих",
    body:
      "Все понравилось, удобный интерфейс! Прошёл входное тестирование, подал заявку на курс, быстро отреагировали! Прошёл курс для начинающих, понравился.",
    // Отзыв из Яндекса, но без своей аватарки (показываются инициалы) — source
    // помечен явно, чтобы стрелка вела на страницу отзывов компании.
    image: "",
    source: "yandex-maps",
    course: "online-chinese",
  },
  {
    author: "Геннадий В.",
    result: "Рекомендует школу",
    body:
      "Все очень хорошо! Высокое качество образования, удобный интерфейс в личном кабинете. Рекомендую!",
    image: "https://avatars.mds.yandex.net/get-yapic/51169/AYqwtynDIxUyG2L54RqXK8Sfcw-1/orig",
    course: "business-chinese",
  },
  {
    author: "Алина Т.",
    result: "Доступная цена и удобное приложение",
    body:
      "Обучение проходит замечательно! Материал легко усваивается. Приложение очень удобное, а преподаватели весёлые и урок проходит не скучно, а главное доступная цена за такое качество.",
    // Аватарка из Яндекса. URL контентно-адресуемый (get-yapic): при смене фото
    // в Яндексе меняется и ссылка — обнови вручную. Пусто = цветные инициалы.
    image: "https://avatars.mds.yandex.net/get-yapic/26311/cEZbEbmK0WwpRjkyfnLVDoV6xQk-1/orig",
    date: "2022-11-08",
    source: "yandex-maps",
    rating: 5,
    verifyUrl:
      "https://yandex.com/maps/org/129397906214/reviews?reviews%5BpublicId%5D=gze1d7ybb6v9w4c53wyp0211bw",
    course: "chinese-for-adults",
  },
  {
    author: "Ирина В.",
    result: "Дочь занимается с удовольствием",
    body:
      "Спасибо огромное! Дочь очень довольна. Очень нравятся преподаватели, хорошая подача материала, позитивные, креативные, находят общий язык с детьми. Молодцы!",
    // Аватарка из Яндекса — см. комментарий у отзыва Алины Т. выше.
    image: "https://avatars.mds.yandex.net/get-yapic/28439/El0ni2gQCDA40s9cCB4G3AJvxnA-1/orig",
    date: "2022-11-01",
    source: "yandex-maps",
    rating: 5,
    verifyUrl:
      "https://yandex.com/maps/org/129397906214/reviews?reviews%5BpublicId%5D=3p58h3xbxngf5h4xbw9j838w5g",
    course: "chinese-for-kids",
  },
];

/**
 * Ссылка на отзыв в Яндекс.Картах, если отзыв вообще «подтягивается» из
 * Яндекса. Признак — отзыв с verifyUrl (прямой пермалинк) ИЛИ с аватаркой,
 * взятой из Яндекса (avatars.mds.yandex.net) — значит автор реальный из
 * карточки компании. Для пермалинка ведём на сам отзыв, иначе — на страницу
 * отзывов компании. Отзывы без связи с Яндексом (только инициалы) → null.
 */
export function getReviewYandexUrl(review: Review): string | null {
  if (review.verifyUrl) return review.verifyUrl;
  const fromYandex =
    review.source === "yandex-maps" ||
    review.image.includes("avatars.mds.yandex.net");
  return fromYandex ? YANDEX_BUSINESS_REVIEWS_URL : null;
}

/**
 * Returns the reviews relevant to a specific course landing. The first match
 * is course-specific; the next falls back to a generic verified Yandex.Maps
 * review so every course page emits at least one Review JSON-LD node.
 */
export function getReviewsForCourse(courseSlug: string, limit = 2): Review[] {
  const direct = reviews.filter((r) => r.course === courseSlug).slice(0, limit);
  if (direct.length >= limit) return direct;
  // Top up with verified (Yandex.Maps) reviews so even courses without a
  // dedicated alumnus get social proof + Review schema.
  const fallback = reviews.filter(
    (r) => r.source === "yandex-maps" && r.course !== courseSlug,
  );
  return [...direct, ...fallback].slice(0, limit);
}

export const results = [
  {
    value: "6 мес.",
    title: "до разговорного уровня",
    description:
      "Программа выстроена так, чтобы за полгода вы вышли на уровень HSK 2 — это разговорный фундамент и доступ к аутентичным текстам.",
  },
  {
    value: "до 5",
    title: "человек в группе",
    description:
      "В мини-группе у каждого хватает времени на речь, обратную связь и разбор ошибок — и сохраняется живая атмосфера.",
  },
  {
    value: "13%",
    title: "налоговый вычет",
    description:
      "При наличии права можно вернуть до 19 500 ₽ за своё обучение или до 14 300 ₽ за обучение ребёнка. Фактическая сумма зависит от расходов, НДФЛ и законных лимитов.",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    title: COURSE_PACKAGES.introduction.title,
    price: COURSE_PACKAGES.introduction.priceLabel,
    regularPrice: COURSE_PACKAGES.introduction.regularPriceLabel,
    priceNote: "Ранний доступ для первых участников",
    cta: {
      label: "Попробовать 3 урока бесплатно",
      href: "https://my.chinachild.ru/course-start",
    },
    badge: "3 урока бесплатно",
    description:
      "Сначала научитесь слышать четыре тона, затем — управлять голосом в Tone Mirror, читать пиньинь и произносить первые фразы без русского акцента.",
    features: [
      `${COURSE_PACKAGES.introduction.lessonCount} полноценных урока по 22–30 минут`,
      "Первые 3 урока — бесплатно",
      "Тренировка четырёх тонов на слух",
      "Tone Mirror: ваш голос рядом с образцом",
      "Пиньинь, артикуляция и сложные звуки",
      "Первые диалоги: знакомство, цены, кафе и дорога",
    ],
    image: {
      src: "/pricing/vvedenie-3d.webp",
      alt: "",
      width: 2216,
      height: 1264,
    },
  },
  {
    title: COURSE_PACKAGES.individual.title,
    price: COURSE_PACKAGES.individual.priceLabel,
    badge: "Востребованный курс",
    description:
      "Один модуль рассчитан на месяц: 8 занятий по 60 минут, персональный план и гибкий график. После него можно продолжить обучение, отдельно оплатив следующий модуль.",
    featured: true,
    features: [
      "Персональный план обучения",
      "Гибкий график",
      "Пакет литературы",
      "Задания к каждому уроку",
      "Сопровождение куратором на протяжении всего курса",
      `${COURSE_PACKAGES.individual.lessonCount} занятий по ${COURSE_PACKAGES.individual.lessonMinutes} минут`,
      "Без подписки, рассрочки и автоматического списания",
      "Следующий модуль — только по решению ученика",
      "Подготовка к HSK",
      "Преподаватель уровня HSK4+",
    ],
    image: {
      src: "/pricing/individualnyy-3d.webp",
      alt: "",
      width: 1600,
      height: 639,
    },
  },
  {
    title: COURSE_PACKAGES.group.title,
    price: COURSE_PACKAGES.group.priceLabel,
    badge: "Самостоятельная практика",
    description:
      "Небольшие группы до 5 человек — как с репетитором, но дешевле. Доступ к записи уроков, закрытый чат, литература и сопровождение куратора.",
    features: [
      "Небольшие группы",
      "Как с репетитором, но дешевле",
      "Доступна запись урока",
      "Закрытый чат с участниками",
      "Пакет литературы",
      "Задания к каждому уроку",
      "Сопровождение куратором на протяжении всего курса",
      `${COURSE_PACKAGES.group.durationHours} ${COURSE_PACKAGES.group.hourKind} часов`,
    ],
    image: {
      src: "/pricing/gruppovoy-3d.webp",
      alt: "",
      width: 2106,
      height: 948,
    },
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Сколько стоит обучение?",
    answer:
      "Самостоятельный курс «Китайский с нуля» — 9 990 ₽ по цене раннего доступа вместо 12 990 ₽: 24 урока по 22–30 минут, первые 3 урока бесплатно. Это разовая покупка с бессрочным доступом. Групповой курс — 15 990 ₽ за 8 групповых занятий. Индивидуальный модуль — 17 990 ₽ за один месяц и 8 занятий по 60 минут.",
  },
  {
    question: "Есть ли домашнее задание?",
    answer:
      "Да. Чтобы быстро и качественно выучить китайский, придётся погрузиться в культуру Китая. Но дома вас не ждёт стопка текстов — мы стараемся, чтобы домашняя работа была интересной и её хотелось обсудить на занятии.",
  },
  {
    question: "Я ещё плохо знаю язык, мне будет сложно общаться с носителем?",
    answer:
      "Преподаватель всегда подстраивается под средний уровень группы. Наши преподаватели — профессионалы с большим опытом, способные найти подход к каждому ученику.",
  },
  {
    question: "Как проходит обучение?",
    answer:
      "Через личный кабинет на сайте. В нём публикуются все лекции, назначаются тесты, после каждого урока приходит отчёт. Групповые занятия записываются, их можно пересмотреть. В дополнительных разделах есть варианты HSK с ответами и большая база учебных материалов.",
  },
  {
    question: "Могу ли я учиться с телефона?",
    answer:
      "Да, личный кабинет полностью адаптирован под мобильное устройство.",
  },
  {
    question: "Как понять, какой у меня уровень языка?",
    answer:
      "Пройдите наш онлайн-тест на уровень HSK — 25 вопросов с вариантами ответа. Если у вас нет даже примерного представления, рекомендуем начать с уровня HSK 1 и постепенно повышать сложность.",
  },
  {
    question: "Можно ли вернуть налоговый вычет?",
    answer:
      "При наличии права на социальный налоговый вычет можно вернуть до 19 500 ₽ за своё обучение или до 14 300 ₽ за обучение каждого ребёнка. Размер возврата зависит от фактических расходов, уплаченного НДФЛ и установленных законом лимитов.",
  },
  {
    question: "С какого возраста можно учиться?",
    answer:
      "С 7 лет. Для детей и подростков программа подстраивается под возраст, интересы и школьную нагрузку. Доступен индивидуальный модуль за 17 990 ₽ на один месяц: 8 занятий по 60 минут; после него можно отдельно оплатить следующий модуль без автоматического списания.",
  },
];

export const footerLinks = [
  { title: "Курсы китайского языка", href: "/courses" },
  { title: "Репетитор китайского", href: "/repetitor-kitayskogo" },
  { title: "Китайский с нуля", href: "/learn/beginners" },
  { title: "Экзамен HSK", href: "/learn/hsk" },
  { title: "Тест на уровень HSK", href: "/chinese/hsk-test" },
  { title: "Подготовка к HSK", href: "/courses/hsk-preparation" },
  { title: "Детям от 7 лет", href: "/courses/chinese-for-kids" },
  { title: "Взрослым с нуля", href: "/courses/chinese-for-adults" },
  { title: "Бизнес-китайский", href: "/courses/business-chinese" },
  { title: "Обучение сотрудников", href: "/corporate" },
  { title: "Китайский онлайн", href: "/courses/online-chinese" },
  { title: "Цены", href: "/price" },
  { title: "Бесплатный пробный", href: "/free-trial" },
  { title: "Города", href: "/cities" },
  { title: "Группа vs индивидуально", href: "/compare/mini-group-vs-individual" },
  { title: "О школе", href: "/about" },
  { title: "Команда", href: "/team" },
  { title: "Работа в ChinaChild", href: "/careers" },
  { title: "Методика", href: "/methodology" },
  { title: "Результаты", href: "/results" },
  { title: "Отзывы", href: "/reviews" },
  { title: "Блог", href: "/blog" },
  { title: "Грамматика", href: "/grammar" },
  { title: "Словарь", href: "/dictionary" },
  { title: "Глоссарий", href: "/glossary" },
  // Legal / regulatory cluster — kept at the bottom of the footer so it
  // doesn't break the flow of marketing/content links above. Order
  // matches Yandex Praktikum/Skyeng: license → docs → public treaty →
  // user agreement → privacy policy.
  { title: "Лицензия", href: "/license" },
  { title: "Публичная оферта", href: "/public-treaty" },
  { title: "Пользовательское соглашение", href: "/user-agreement" },
  { title: "Политика конфиденциальности", href: "/privacy-policy" },
  { title: "Сведения об образовательной организации", href: "/docs" },
];

export const siteFacts = {
  aggregateRating: 4.9,
  reviewCount: 6,
  contactEmail: CONTACT_EMAIL,
  logoUrl: absoluteUrl("/brand-mark.svg"),
  freeTrialUrl: absoluteUrl("/zayavka"),
  siteUrl: SITE_URL,
  siteName: SITE_NAME,
};
