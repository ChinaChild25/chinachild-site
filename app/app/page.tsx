import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Mic, NotebookPen } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import LeadModal from "@/components/forms/LeadModal";
import JsonLd from "@/components/seo/JsonLd";
import AppShowcase, { type AppShowcaseSlide } from "@/components/sections/AppShowcase";
import FAQSection from "@/components/sections/FAQSection";
import StoreBadges from "@/components/ui/StoreBadges";
import { buttonStyles } from "@/components/ui/button";
import { buildMetadata } from "@/lib/metadata";
import { createMobileAppNode, createPageGraph } from "@/lib/schema";
import { APP_STORE_ID } from "@/lib/site-config";
import styles from "./page.module.css";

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
    icon: Mic,
    title: "Проверка произношения с AI",
    body: "Скажите слово в микрофон. AI распознаёт, что прозвучало, а тон приложение проверяет отдельно, по высоте вашего голоса.",
  },
  {
    icon: NotebookPen,
    title: "Домашние задания",
    body: "Ответьте текстом, голосом или фотографией тетради. Преподаватель увидит работу в очереди на проверку.",
  },
  {
    icon: BookOpen,
    title: "Справочник по грамматике",
    body: "Правила и примеры под рукой, когда делаете задание или забыли конструкцию с прошлого занятия.",
  },
];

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
    <main>
      <Breadcrumbs items={breadcrumbs} />
      <JsonLd data={pageSchema} id="app-page-schema" />

      <PageHero
        eyebrow="Бесплатно для учеников"
        title="Приложение для изучения китайского"
        description="Уроки с преподавателем, тренажёр иероглифов, карточки HSK и проверка произношения в одном телефоне. Отдельная подписка не нужна: приложение входит в обучение в ChinaChild."
        actions={<StoreBadges solid />}
        variant="violet"
        heroToneClass="card-hero-beginners"
        illustration="/app/hero-screens.webp"
        illustrationAlt="Экраны приложения ChinaChild: тренажёр иероглифов, карточка слова и список слов нового HSK 1"
        illustrationWidth={1345}
        illustrationHeight={980}
        illustrationFill
      />

      <section className="page-shell-wide section-space">
        <AppShowcase title="Всё для китайского на уроке и после" slides={features} />
        <div className={styles.more}>
          {more.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <Icon aria-hidden size={26} strokeWidth={1.75} className={styles.moreIcon} />
              <h3 className="mt-3 text-[1.125rem] font-medium leading-[1.25] text-[var(--ink)]">
                {title}
              </h3>
              <p className="mt-2 text-base leading-[1.55] text-[var(--muted-strong)]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell-wide section-space">
        <div className={`card-block card-block-lg card-ink ${styles.access}`}>
          <div className={styles.accessCopy}>
            <h2 className="section-title">
              Учитесь в школе — приложение бесплатно
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.6] text-white/75">
              Во многих приложениях для китайского карточки и тренажёр письма открываются по
              подписке. У нас вы платите только за курс, а всё для практики получаете вместе с ним.
            </p>
            <ol className={styles.steps}>
              {steps.map((step, index) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber} aria-hidden>
                    {index + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-[1.125rem] font-medium leading-[1.3] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-md text-base leading-[1.5] text-white/75">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.phone} aria-hidden>
            <Image src="/app/phone-words.webp" alt="" width={600} height={1205} sizes="300px" />
          </div>
        </div>
      </section>

      <FAQSection items={faqs} title="Вопросы о приложении" schema={false} schemaId="app-faq" />

      <section className="page-shell-wide section-space">
        <div className="card-block card-block-lg card-violet-soft">
          <div className="max-w-3xl">
            <h2 className="section-title">
              Начните с бесплатного пробного урока
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--muted-strong)]">
              Познакомитесь с преподавателем, узнаете свой уровень и решите, подходит ли вам школа.
              Подробнее о приложении — в{" "}
              <Link href="/blog/prilozhenie-chinachild" className="underline underline-offset-4">
                статье о запуске
              </Link>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LeadModal
                triggerClassName={buttonStyles({ size: "large" })}
                source="app-page-cta"
                suppressFloatingCta
              >
                Записаться на урок
              </LeadModal>
              <Link
                href="/courses"
                className={buttonStyles({ variant: "secondary", size: "large" })}
              >
                Выбрать курс
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
