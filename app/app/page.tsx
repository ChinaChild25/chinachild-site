import { BlogArt } from "@/components/content/BlogArt";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import AppShowcase, { type AppShowcaseSlide } from "@/components/sections/AppShowcase";
import JsonLd from "@/components/seo/JsonLd";
import { AppHero, WordCard, WriteWater } from "@/components/studio/AppParts";
import { Hands } from "@/components/studio/Devices";
import { Icon, StudioFaq, StudioFinal, StudioPage } from "@/components/studio/Studio";
import s from "@/components/studio/app.module.css";
import StoreBadges from "@/components/ui/StoreBadges";
import { buildMetadata } from "@/lib/metadata";
import { createMobileAppNode, createPageGraph } from "@/lib/schema";
import { APP_STORE_ID } from "@/lib/site-config";

const description =
  "Приложение ChinaChild для iPhone и Android: видеоуроки, тренажёр иероглифов, карточки HSK и проверка тонов. Бесплатно для учеников школы с оплаченным курсом.";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Приложение для изучения китайского языка — ChinaChild",
    description,
    path: "/app",
    keywords: [
      "приложение для изучения китайского языка",
      "приложение ChinaChild",
      "тренажёр иероглифов",
      "карточки HSK",
      "приложение для китайского на iPhone",
      "приложение для китайского на Android",
    ],
  }),
  // Системный баннер Safari: на iPhone предлагает установить или открыть приложение.
  itunes: { appId: APP_STORE_ID },
};

const features: AppShowcaseSlide[] = [
  {
    title: "Тренажёр иероглифов",
    body: "Пишите знак пальцем, черту за чертой: по контуру, с опорой, потом по памяти. Забыли порядок — приложение подскажет следующую черту.",
    image: "/app/phone-writing.webp",
    alt: "Тренировка письма в приложении ChinaChild: иероглиф 水 «вода» по памяти",
    tone: "violet",
  },
  {
    title: "Карточки слов HSK",
    body: "Слова разложены по уровням, в том числе по новому HSK 3.0. Карточка возвращается в тот день, когда слово пора повторить.",
    image: "/app/phone-cards.webp",
    alt: "Карточка слова 咖啡 «кофе» с пиньинем, переводом и примером",
    tone: "lime",
  },
  {
    title: "Урок с преподавателем",
    body: "Видеозвонок открывается из расписания одной кнопкой. Там же чат занятия и доска, на которой пишет преподаватель.",
    image: "/app/phone-lesson.webp",
    alt: "Видеоурок китайского с преподавателем в приложении ChinaChild",
    tone: "sky",
  },
  {
    title: "Прогресс после урока",
    body: "Разбор показывает, как меняются речь, лексика и грамматика: что уже получается и что повторить до следующей встречи.",
    image: "/app/phone-progress.webp",
    alt: "Экран успеваемости: грамматика и уровень речи по шкале HSK",
    tone: "peach",
  },
  {
    title: "Расписание",
    body: "Ближайший урок всегда сверху, время показано в вашем часовом поясе. Перед началом приложение напомнит о занятии.",
    image: "/app/phone-schedule.webp",
    alt: "Расписание уроков китайского в приложении ChinaChild",
    tone: "violet",
  },
  {
    title: "Чат со школой",
    body: "Преподаватель и куратор на связи между уроками. Можно отправить голосовое и попросить послушать тоны.",
    image: "/app/phone-chat.webp",
    alt: "Переписка с преподавателем китайского в приложении ChinaChild",
    tone: "sky",
  },
];

const more = [
  {
    icon: "wave-signal-square",
    colors: ["#5b45ea", "#cdbeff"],
    title: "Проверка произношения с AI",
    body: "Скажите слово в микрофон. AI распознаёт, что прозвучало, а тон приложение проверяет отдельно, по высоте вашего голоса.",
  },
  {
    icon: "fill-and-sign",
    colors: ["#ff6338", "#ffb9ae"],
    title: "Домашние задания",
    body: "Ответьте текстом, голосом или фотографией тетради. Преподаватель увидит работу в очереди на проверку.",
  },
  {
    icon: "class-lesson",
    colors: ["#1f5bff", "#cfe3ff"],
    title: "Справочник по грамматике",
    body: "Правила и примеры под рукой, когда делаете задание или забыли конструкцию с прошлого занятия.",
  },
] as const;

const steps = [
  {
    title: "Придите на пробный урок",
    body: "Он бесплатный. Преподаватель определит уровень и покажет, как проходят занятия.",
  },
  {
    title: "Выберите курс",
    body: "После зачисления школа выдаст аккаунт ученика. Он один для сайта и приложения.",
  },
  {
    title: "Скачайте приложение",
    body: "Войдите с тем же логином. Расписание, слова и задания уже будут внутри.",
  },
];

const faqs = [
  {
    question: "Приложение ChinaChild платное?",
    answer:
      "Нет. Ученики с оплаченным курсом пользуются приложением бесплатно, отдельной подписки на тренажёр иероглифов или карточки нет. Оплачивается только обучение в школе.",
  },
  {
    question: "Можно ли пользоваться приложением без курса?",
    answer:
      "Нет, это приложение для учеников школы. Скачать его может любой, но для входа нужен аккаунт, который ChinaChild выдаёт при зачислении. Познакомиться со школой можно на бесплатном пробном уроке.",
  },
  {
    question: "С какого возраста можно пользоваться приложением?",
    answer:
      "С 13 лет. Ученики младше занимаются в личном кабинете на сайте: уроки проходят в браузере, приложение для них не требуется.",
  },
  {
    question: "На каких устройствах работает приложение?",
    answer:
      "На iPhone и iPad с iOS или iPadOS 16.4 и новее, а также на телефонах с Android. Скачать его можно в App Store и Google Play.",
  },
  {
    question: "Чем приложение отличается от личного кабинета на сайте?",
    answer:
      "Это один и тот же аккаунт: расписание, переписка, слова и задания общие. На компьютере удобнее вести урок с материалами на большом экране, в телефоне — повторять слова, писать иероглифы и получать напоминания.",
  },
  {
    question: "Заменит ли приложение преподавателя?",
    answer:
      "Нет. Приложение помогает заниматься между уроками: повторять слова, запоминать порядок черт, проверять тоны. Объяснить ошибку, поставить речь и построить программу может только преподаватель.",
  },
];

const breadcrumbs = [
  { name: "Главная", path: "/" },
  { name: "Приложение", path: "/app" },
];

const pageGraph = createPageGraph({
  url: "/app",
  name: "Приложение ChinaChild для изучения китайского",
  description,
  breadcrumbs,
  faqs,
});

const pageSchema = {
  ...pageGraph,
  "@graph": [...(pageGraph["@graph"] as unknown[]), createMobileAppNode(description)],
};

export default function AppPage() {
  return (
    <StudioPage crumbs={breadcrumbs}>
      <JsonLd data={pageSchema} id="app-page-schema" />

      <AppHero>
        <h1>Приложение для изучения китайского</h1>
        <p className="cs-lead">
          Уроки с преподавателем, тренажёр иероглифов, карточки HSK и проверка произношения в одном
          телефоне. Отдельная подписка не нужна: приложение входит в обучение в ChinaChild.
        </p>
        <StoreBadges solid />
      </AppHero>

      <section>
        <AppShowcase title="Всё для китайского на уроке и после" slides={features} />
      </section>

      <section>
        <div className="cs-head">
          <h2>Попробуйте прямо здесь</h2>
          <p>Так устроены две тренировки в приложении: письмо по порядку черт и карточки слов.</p>
        </div>
        <div className={s.try}>
          <WriteWater />
          <WordCard />
        </div>
      </section>

      <section>
        <h2 className="cs-vh">Что ещё есть в приложении</h2>
        <ul className="cs-trio">
          {more.map((item) => (
            <li
              key={item.title}
              style={{ "--i1": item.colors[0], "--i2": item.colors[1] } as CSSProperties}
            >
              <Icon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className={`cs-block cs-on ${s.access}`}>
          <div>
            <h2>Учитесь в школе&nbsp;— приложение бесплатно</h2>
            <p className="cs-lead">
              Во многих приложениях для китайского карточки и тренажёр письма открываются по подписке. У
              нас вы платите только за курс, а всё для практики получаете вместе с ним.
            </p>
            <ol className="cs-list cs-steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className={s.phone}>
            <Hands name="words" alt="" sizes="(max-width: 760px) 100vw, 680px" />
          </div>
        </div>
      </section>

      <StudioFaq title="Вопросы о приложении" items={faqs} />

      <StudioFinal
        title="Начните с бесплатного пробного урока"
        text="Познакомитесь с преподавателем, узнаете свой уровень и решите, подходит ли вам школа."
        pattern={["ton", "#5b45ea", "#cdbeff"]}
        background="#efeaff"
        source="app-page-cta"
      >
        <p className="cs-chips">
          <Link href="/courses">Выбрать курс</Link>
          <Link href="/blog/prilozhenie-chinachild">
            <BlogArt slug="prilozhenie-chinachild" />
            Статья о запуске приложения
          </Link>
        </p>
      </StudioFinal>
    </StudioPage>
  );
}
