import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MAP_IFRAME_SRC,
  YANDEX_RATING,
  YANDEX_REVIEW_COUNT,
  YANDEX_SHORT_URL,
} from "@/components/sections/YandexLocalSection";
import JsonLd from "@/components/seo/JsonLd";
import { OneCabinet } from "@/components/studio/AboutParts";
import { Screens, type Screen } from "@/components/studio/OnlineParts";
import Quotes from "@/components/studio/Quotes";
import {
  Icon,
  StudioFaq,
  StudioFinal,
  StudioPage,
  TrialButton,
} from "@/components/studio/Studio";
import s from "@/components/studio/about.module.css";
import { buildMetadata } from "@/lib/metadata";
import {
  absoluteUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  LICENSE_PROGRAM,
  LICENSE_REGION_INSTRUMENTAL,
  SITE_URL,
  YANDEX_BUSINESS_PROFILE_URL,
  YANDEX_BUSINESS_REVIEWS_URL,
} from "@/lib/site-config";
import { reviews } from "@/lib/site-data";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title:
      "О школе ChinaChild — онлайн-школа китайского языка с лицензией Москвы",
    description:
      "Онлайн-школа китайского языка ChinaChild для взрослых и детей от 7 лет: лицензия Москвы, 4 преподавателя, программа HSK 1–2 за 6 месяцев, налоговый вычет.",
    path: "/about",
    keywords: [
      "о школе chinachild",
      "онлайн школа китайского",
      "лицензированная школа китайского",
      "школа китайского языка",
      "онлайн обучение китайскому",
      "разговорный китайский школа",
      "школа китайского с лицензией Москвы",
    ],
  });
}

const facts = [
  { value: "HSK 1–6", label: "Все уровни экзамена" },
  { value: "6 мес.", label: "До разговорного, HSK 2" },
  { value: "до 5", label: "Человек в мини-группе" },
  { value: "13%", label: "Налоговый вычет" },
];

const work = [
  {
    title: "Учим с нуля до разговорного",
    body: "По программе HSK 1–2, за 6 месяцев в мини-группах.",
  },
  {
    title: "Работаем по лицензии Москвы",
    body: "По итогам выдаём документ для налогового вычета.",
  },
  {
    title: "Ведём уроки на своей платформе",
    body: "Видеозвонок, чат, домашка, записи занятий и тренажёр в одной вкладке браузера.",
  },
  {
    title: "Ставим на каждый курс троих",
    body: "Русскоязычный методист, преподаватель-носитель из Китая и умный помощник в кабинете, который подсказывает между уроками.",
  },
];

const reasons = [
  {
    icon: "airplane-enabled",
    colors: ["#1f5bff", "#cfe3ff"],
    title: "Учим из дома, с работы и из дороги",
    body: "Уроки идут прямо в браузере: ничего ставить и обновлять не нужно, ссылка на занятие живёт в личном кабинете. Платформа работает на компьютере, планшете и телефоне, поэтому пропустить урок из-за командировки или переезда практически невозможно.",
  },
  {
    icon: "document-certificate",
    colors: ["#ff6338", "#ffb9ae"],
    title: "Программа HSK\u00a01\u2060–\u20602 в реестре Москвы",
    body: "Школа работает по лицензии Департамента образования и науки Москвы. Программа дополнительного профессионального образования соответствует HSK 1–2. При наличии права на вычет можно вернуть до 19 500 ₽ за своё обучение или до 14 300 ₽ за обучение ребёнка.",
  },
  {
    icon: "user-multiple-accounts",
    colors: ["#5b45ea", "#cdbeff"],
    title: "До 5 человек — у каждого есть голос",
    body: "70% урока — практика речи. В группе на 30 человек ученик молчит и слушает; у нас каждый успевает 5–8 раз произнести фразу, услышать поправку и снова сказать. Для детей от 7 лет и подростков доступен индивидуальный модуль на месяц: 8 занятий по 60 минут.",
  },
] as const;

const screens: Screen[] = [
  {
    title: "Один кабинет вместо пяти ссылок",
    text: "Урок, расписание, чат с куратором, домашка, записи и тренажёр. Не нужно искать ссылку на Zoom и переписку в трёх мессенджерах.",
    image: {
      src: "/studio/platform-lesson.webp",
      alt: "Видеоурок китайского языка в личном кабинете ChinaChild",
      width: 1700,
      height: 967,
    },
  },
  {
    title: "Видеозаписи и конспекты",
    text: "Каждый урок автоматически попадает в кабинет. Пропустили занятие — посмотрели запись; забыли правило — открыли конспект к нужной теме.",
    image: {
      src: "/studio/platform-summary.webp",
      alt: "Записи уроков китайского языка в личном кабинете",
      width: 1500,
      height: 411,
    },
  },
  {
    title: "Тренажёр между уроками",
    text: "30 минут в день закрывают главный провал онлайн-обучения. Тоны через микрофон, иероглифы по порядку черт и короткий диалог с помощником на базе ChatGPT.",
    image: {
      src: "/studio/platform-write.webp",
      alt: "AI-тренажёр иероглифов и тонов в кабинете ChinaChild",
      width: 1300,
      height: 910,
    },
  },
  {
    title: "Расписание и напоминания",
    text: "Синхронизируется с Google Calendar и iCal, а уведомления приходят за час до урока. Школьники и взрослые с плотным графиком перестают пропускать.",
    image: {
      src: "/studio/platform-schedule.webp",
      alt: "Расписание занятий в личном кабинете школы китайского",
      width: 1500,
      height: 405,
    },
  },
  {
    title: "Прогресс",
    text: "Личный план обучения по HSK 1–6: видно сданные темы и сколько осталось до сертификата.",
    image: {
      src: "/studio/platform-skills.webp",
      alt: "Трекинг прогресса по HSK в личном кабинете ChinaChild",
      width: 1500,
      height: 656,
    },
  },
];

const journey = [
  {
    month: "0–1 месяц",
    title: "Пиньинь, тоны, первые иероглифы",
    body: "Учим читать пиньинь, ставим четыре тона на микрофоне тренажёра, разбираем структуру иероглифа. Цель — понять, что китайский — это система, а не хаос знаков.",
  },
  {
    month: "1–3 месяц",
    title: "HSK 1, простые диалоги",
    body: "150 слов, базовая грамматика, бытовые сценарии: знакомство, числа, время, семья. К концу третьего месяца ученик заказывает чай и спрашивает дорогу.",
  },
  {
    month: "3–5 месяц",
    title: "HSK 2, связная речь",
    body: "300 слов, прошедшее время, сравнения, причины. Ученики собирают фразы в связную речь и впервые проходят пробный HSK на платформе.",
  },
  {
    month: "5–6 месяц",
    title: "Разговорный уровень",
    body: "Финальный спринт: уроки с носителем, ролевые диалоги, мини-презентации. На выходе ученик уверенно говорит на бытовые темы и сдаёт HSK 2 на сертификат.",
  },
];

const comparison = [
  {
    feature: "Лицензия и налоговый вычет 13%",
    chinachild: true,
    selfStudy: false,
    tutor: false,
    massCourse: false,
  },
  {
    feature: "Видеозаписи всех уроков в кабинете",
    chinachild: true,
    selfStudy: "частично",
    tutor: false,
    massCourse: true,
  },
  {
    feature: "Мини-группы до 5 человек",
    chinachild: true,
    selfStudy: false,
    tutor: "1 на 1",
    massCourse: false,
  },
  {
    feature: "Преподаватель + носитель + AI",
    chinachild: true,
    selfStudy: false,
    tutor: false,
    massCourse: false,
  },
  {
    feature: "AI-тренажёр тонов и иероглифов",
    chinachild: true,
    selfStudy: false,
    tutor: false,
    massCourse: false,
  },
  {
    feature: "Документ об образовании",
    chinachild: true,
    selfStudy: false,
    tutor: false,
    massCourse: "редко",
  },
];

const audiences = [
  {
    title: "Детям от 7 лет",
    body: "И подросткам, которым нужен китайский для поступления, ОГЭ-сценариев или дополнительного языка. Индивидуальный модуль оплачивается за один месяц без подписки; следующий модуль приобретается отдельно.",
  },
  {
    title: "Взрослым с нуля",
    body: "Бухгалтеры, дизайнеры, инженеры, мамы в декрете — все, кто хочет начать с чистого листа. Учим без академической муштры, но по структуре HSK.",
  },
  {
    title: "Работающим с Китаем",
    body: "Закупки, логистика, маркетплейсы, фабрики. Курс «Бизнес-китайский» с Анастасией Ериной — лексика переговоров и переписки с поставщиками.",
  },
  {
    title: "Готовящимся к HSK",
    body: "Поступление в китайский вуз, стажировка, виза. Преподаватель ведёт ученика к нужному уровню HSK по официальной структуре экзамена.",
  },
];

const faqs = [
  {
    question: "Что такое ChinaChild?",
    answer:
      "ChinaChild — это онлайн-школа китайского языка с образовательной лицензией Москвы. Программа HSK 1–2, формат полностью онлайн, мини-группы до 5 человек и собственная обучающая платформа без Zoom.",
  },
  {
    question: "Как устроено обучение в школе?",
    answer:
      "Уроки идут прямо в браузере. У ученика есть личный кабинет с расписанием, чатом, домашкой, записями уроков и тренажёром. Между занятиями — 30 минут в день в тренажёре: тоны, иероглифы и короткие диалоги с умным помощником.",
  },
  {
    question: "Сколько времени занимает курс?",
    answer:
      "Базовый маршрут — 6 месяцев до разговорного уровня HSK 2: первый месяц — пиньинь и тоны, к третьему — HSK 1, к пятому — HSK 2, шестой — разговорный спринт с носителем.",
  },
  {
    question: "Можно ли получить налоговый вычет?",
    answer:
      "Школа работает по лицензии Департамента образования и науки Москвы и выдаёт документы для вычета. При наличии права можно вернуть до 19 500 ₽ за своё обучение или до 14 300 ₽ за обучение ребёнка; сумма зависит от расходов, уплаченного НДФЛ и законных лимитов.",
  },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${absoluteUrl("/about")}#aboutpage`,
  url: absoluteUrl("/about"),
  name: "О школе ChinaChild",
  description:
    "ChinaChild — лицензированная онлайн-школа китайского языка для детей от 7 лет, подростков, студентов и взрослых. Программа HSK 1–2, мини-группы до 5 человек, своя обучающая платформа.",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  isPartOf: { "@id": `${SITE_URL}/#website` },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${absoluteUrl("/about")}#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

function Mark({ value }: { value: boolean | string }) {
  if (typeof value === "string") return value;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={value ? "да" : "нет"}
      data-no={value ? undefined : ""}
    >
      <path d={value ? "M4 12.6l5.4 5L20 6.6" : "M7 12h10"} />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "О школе", path: "/about" },
      ]}
    >
      <JsonLd data={aboutSchema} id="about-page" />
      <JsonLd data={faqSchema} id="about-faq" />

      <section>
        <div className={`cs-block cs-on ${s.hero}`}>
          <div className={s.heroText}>
            <h1>ChinaChild&nbsp;— лицензированная онлайн-школа китайского языка</h1>
            <p className="cs-lead">
              Помогаем детям от 7 лет, подросткам, студентам и взрослым без подготовки выйти на
              разговорный китайский за 6 месяцев.
            </p>
            <div className="cs-actions">
              <TrialButton source="about-hero" />
              <Link href="/methodology" className="cs-link">
                Методика школы
              </Link>
            </div>
          </div>
          <div className={s.sign} lang="zh" aria-hidden="true">
            <span>
              <i>学</i>
              <i>校</i>
            </span>
          </div>
        </div>
        <dl className="cs-numbers">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <div className={`cs-block cs-on ${s.mission}`}>
          <div>
            <h2>Чтобы китайский перестал быть «когда-нибудь потом»</h2>
            <p className="cs-lead">
              Большинство людей бросают китайский в первые два месяца — не из-за сложности языка, а
              из-за неудобных инструментов: ссылка на видеозвонок теряется, домашка лежит в одном
              чате, преподаватель пишет в другом, конспект — в третьем.
            </p>
            <p className="cs-lead">
              Мы собрали школу так, чтобы убрать это трение и оставить только то, что важно:
              регулярные занятия, понятную программу и человека, который ведёт ученика до результата.
            </p>
          </div>
          <OneCabinet />
        </div>
        <div className={`cs-split ${s.work}`}>
          <div>
            <h3>Онлайн-школа китайского с лицензией, платформой и программой</h3>
          </div>
          <ul className="cs-list">
            {work.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="cs-head">
          <h2>Почему здесь удобно и комфортно заниматься</h2>
          <p>
            Школа собрана вокруг трёх решений, которые делают онлайн-обучение действительно рабочим, а
            не «вебинарами с Zoom-усталостью».
          </p>
        </div>
        <ul className="cs-trio">
          {reasons.map((reason) => (
            <li
              key={reason.title}
              style={{ "--i1": reason.colors[0], "--i2": reason.colors[1] } as CSSProperties}
            >
              <Icon name={reason.icon} />
              <h3>{reason.title}</h3>
              <p>{reason.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="cs-head">
          <h2>Урок, чат, домашка и записи&nbsp;— в одном кабинете</h2>
          <p>
            Меньше трения — больше регулярности. А регулярность в китайском важнее, чем талант.{" "}
            <Link href="/methodology" className="cs-link">
              Подробнее о методике и платформе
            </Link>
          </p>
        </div>
        <Screens items={screens} color="#ffb9ae" />
      </section>

      <section>
        <div className={`cs-block ${s.way}`}>
          <h2>Что ученик умеет в конце каждого этапа</h2>
          <p className="cs-lead">
            Программа лицензирована и разбита на этапы: после каждого блока есть понятный результат —
            не «прошли тему», а «уже могу сказать».
          </p>
          <ol>
            {journey.map((step, index) => (
              <li key={step.month} style={{ "--step": index + 1 } as CSSProperties}>
                <div className={s.bar}>{step.month}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.versus}>
        <div className="cs-head">
          <h2>Школа vs самоучитель, репетитор и массовые курсы</h2>
          <p>
            Коротко о том, что чаще всего сравнивают перед стартом: лицензия, формат группы, записи,
            инструменты.
          </p>
        </div>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <span className="cs-vh">Что важно</span>
              </th>
              <th scope="col">ChinaChild</th>
              <th scope="col">Самоучитель</th>
              <th scope="col">Репетитор</th>
              <th scope="col">Массовые курсы</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.feature}>
                <th scope="row">{row.feature}</th>
                <td>
                  <Mark value={row.chinachild} />
                </td>
                <td>
                  <Mark value={row.selfStudy} />
                </td>
                <td>
                  <Mark value={row.tutor} />
                </td>
                <td>
                  <Mark value={row.massCourse} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <div className="cs-head">
          <h2>Методист, носитель и AI&nbsp;— три уровня преподавания</h2>
          <p>
            Китайский нельзя выучить только с русскоязычным методистом — нужна живая речь. И только с
            носителем тоже нельзя — взрослому ученику с русским языком в голове нужна логика и
            сравнение. Поэтому на каждом курсе работает связка людей и инструментов.
          </p>
        </div>
        <ul className={s.teachers}>
          <li>
            <Image
              src="/studio/t-ponomareva.webp"
              alt="Анастасия Пономарёва, методист ChinaChild"
              width={900}
              height={900}
              sizes="(max-width: 760px) 96px, 440px"
              style={{ background: "#cfe3ff" }}
            />
            <div>
              <h3>Русскоязычный методист</h3>
              <p>
                Выпускники Даляньского университета и других китайских вузов. Ставят фонетику,
                объясняют грамматику через русский язык и заранее знают, где русскоязычный ученик
                ошибётся.
              </p>
            </div>
          </li>
          <li>
            <Image
              src="/studio/t-zhao.webp"
              alt="Чжао Ли, преподаватель-носитель путунхуа"
              width={900}
              height={900}
              sizes="(max-width: 760px) 96px, 440px"
              style={{ background: "#ff6338" }}
            />
            <div>
              <h3>Носитель путунхуа</h3>
              <p>
                Преподаватель-носитель из Китая даёт живую речь, культурный контекст и разговорную
                скорость, к которой не привыкаешь по учебнику.
              </p>
            </div>
          </li>
          <li>
            <div className={s.helper} lang="zh" aria-hidden="true">
              智
            </div>
            <div>
              <h3>Умный помощник в кабинете</h3>
              <p>
                Не заменяет преподавателя — держит ритм между уроками: напоминает слабые слова, слушает
                произношение и поднимает нужные задания в тренажёре. Работает круглосуточно.
              </p>
            </div>
          </li>
        </ul>
        <div className="cs-actions">
          <Link href="/team" className="cs-link">
            Все преподаватели
          </Link>
          <Link href="/methodology" className="cs-link">
            Как устроена методика
          </Link>
        </div>
      </section>

      <section className="cs-split">
        <div>
          <h2>Кого мы учим в ChinaChild</h2>
          <p className="cs-lead" style={{ marginTop: 22 }}>
            Программа и темп подстраиваются под цель — поступление, экзамен, работа или просто интерес.
          </p>
        </div>
        <ul className="cs-list">
          {audiences.map((audience) => (
            <li key={audience.title}>
              <h3>{audience.title}</h3>
              <p>{audience.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className={`cs-block cs-on ${s.license}`}>
          <div>
            <h2>Образовательная лицензия Москвы и налоговый вычет 13%</h2>
            <p className="cs-lead">
              Школа ведёт деятельность на основании лицензии {LICENSE_REGION_INSTRUMENTAL}. По итогам
              обучения выдаём документ — его прикладывают к заявлению на налоговый вычет 13%.
            </p>
            <details className="cs-more">
              <summary>Подробнее</summary>
              <p>
                Программа {LICENSE_PROGRAM} соответствует международной системе HSK и регулируется
                ФЗ-273 «Об образовании в Российской Федерации». При наличии права можно вернуть до
                19&nbsp;500 ₽ за своё обучение или до 14&nbsp;300 ₽ за обучение ребёнка; фактическая
                сумма зависит от расходов, уплаченного НДФЛ и законных лимитов.
              </p>
            </details>
            <div className="cs-actions">
              <Link href="/license" className="cs-btn">
                Посмотреть лицензию
              </Link>
              <Link href="/courses" className="cs-link">
                Все курсы
              </Link>
            </div>
          </div>
          <div className={s.papers}>
            <Image
              src="/license/license-scan.webp"
              alt="Образовательная лицензия ChinaChild — основная страница"
              title="Образовательная лицензия ChinaChild"
              width={800}
              height={1132}
              sizes="(max-width: 760px) 60vw, 420px"
            />
            <Image
              src="/license/license-app-1.webp"
              alt="Приложение к образовательной лицензии ChinaChild с печатью"
              title="Приложение к лицензии ChinaChild"
              width={800}
              height={1132}
              sizes="(max-width: 760px) 60vw, 420px"
            />
          </div>
        </div>
      </section>

      <Quotes title="Отзывы учеников" items={reviews.slice(0, 2)} />

      <section id="yandex" className={s.place}>
        <div>
          <h2>ChinaChild на Яндекс.Картах</h2>
          <p className="cs-lead" style={{ marginTop: 22 }}>
            Школа зарегистрирована в Яндекс.Бизнесе как «Курсы китайского языка онлайн» — Москва.
          </p>
          <p className={s.rating}>
            <b>{YANDEX_RATING}</b>
            <span>
              {YANDEX_REVIEW_COUNT} отзывов
              <br />
              на Яндексе
            </span>
          </p>
          <div className="cs-actions">
            <a href={YANDEX_SHORT_URL} target="_blank" rel="noopener noreferrer nofollow" className="cs-btn">
              Открыть в Яндекс.Картах
            </a>
            <a
              href={YANDEX_BUSINESS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="cs-link"
            >
              Оставить отзыв
            </a>
            <a
              href={YANDEX_BUSINESS_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="cs-link"
            >
              Карточка школы
            </a>
          </div>
        </div>
        <iframe
          src={MAP_IFRAME_SRC}
          title="Карта: ChinaChild — курсы китайского языка онлайн, Москва"
          loading="lazy"
          allowFullScreen
        />
      </section>

      <StudioFaq title="Вопросы о школе" items={faqs} />

      <StudioFinal
        title="Расскажем про лицензию, программу и формат лично"
        text="На пробном занятии покажем личный кабинет, проверим произношение и подберём маршрут под вашу цель. Отвечаем ежедневно с 09:00 до 21:00 по московскому времени, обычно в течение 1–2 часов."
        pattern={["hui", "#ff6338", "#ffd9cf"]}
        background="#ffe9e3"
        source="about-contact-card"
      >
        <p className="cs-contacts">
          <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <Link href="/diagnostic">Пройти диагностику</Link>
        </p>
      </StudioFinal>
    </StudioPage>
  );
}
