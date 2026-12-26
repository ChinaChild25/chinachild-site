import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Essay } from "@/components/studio/Blocks";
import { GoalChips, ToneDemo, TrialForm } from "@/components/studio/FreeTrialParts";
import GlassHanzi from "@/components/studio/GlassHanzi";
import { Icon, StudioFaq, StudioPage, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/free-trial.module.css";
import { buildMetadata } from "@/lib/metadata";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  LICENSE_DETAILS,
} from "@/lib/site-config";
import type { FaqItem } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Бесплатный пробный урок китайского языка — ChinaChild",
  description:
    "Бесплатный пробный урок китайского: преподаватель оценит уровень, подберёт курс и составит план. Запись на удобное время без обязательств.",
  path: "/free-trial",
  keywords: [
    "пробный урок китайского",
    "бесплатное занятие китайский",
    "первый урок китайского онлайн",
    "пробное занятие HSK",
  ],
});

const goals = [
  { value: "HSK", icon: "document-certificate" },
  { value: "Работа", icon: "bag-suitcase-4" },
  { value: "Переезд", icon: "map-location-star-pin" },
  { value: "Путешествия", icon: "airplane-enabled" },
  { value: "Школа", icon: "graduation-cap" },
  { value: "Разговорная практика", icon: "chat-two-bubbles-oval" },
] as const;

const teachers = [
  {
    slug: "anastasia-ponomareva",
    name: "Анастасия Пономарёва",
    role: "HSK 1–2, старт с нуля",
    image: "t-ponomareva",
    shape: s.arch,
  },
  {
    slug: "zhao-li",
    name: "Чжао Ли",
    role: "Носитель путунхуа, разговорная практика",
    image: "t-zhao",
    shape: s.tall,
  },
  {
    slug: "milena-karlova",
    name: "Милена-Мария Карлова",
    role: "HSK 1–4, автор учебных пособий",
    image: "t-karlova",
    shape: s.corner,
  },
  {
    slug: "anastasia-erina",
    name: "Анастасия Ерина",
    role: "Бизнес-китайский, HSK 1–4",
    image: "t-erina",
    shape: s.dome,
  },
];

const trialFaqs: FaqItem[] = [
  {
    question: "Пробный урок действительно бесплатный?",
    answer:
      "Да. Пробный урок и консультация стоят 0 ₽. После встречи вы сами решаете, продолжать обучение или нет.",
  },
  {
    question: "Сколько длится пробный урок китайского?",
    answer:
      "Обычно 45–60 минут. Этого достаточно, чтобы оценить уровень, разобрать цель и показать формат занятий.",
  },
  {
    question: "Можно прийти с нуля?",
    answer:
      "Да. Если вы никогда не учили китайский, преподаватель покажет стартовый маршрут: пиньинь, 4 тона, первые фразы и базу HSK 1.",
  },
  {
    question: "Кто проводит пробное занятие?",
    answer:
      "Занятие проводит преподаватель или методист ChinaChild. Для произношения и разговорной практики можем подобрать носителя путунхуа.",
  },
  {
    question: "Нужно ли сразу оплачивать курс?",
    answer:
      "Нет. После пробного урока менеджер пришлёт варианты расписания и оплаты, а решение остаётся за вами.",
  },
];

export default function FreeTrialPage() {
  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Пробный урок", path: "/free-trial" },
      ]}
    >
      <section className={`cs-block ${s.hero}`}>
        <video
          src="/studio/teacher-hello.mp4"
          poster="/studio/teacher-hello.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className={s.heroText}>
          <h1>Бесплатный пробный урок китайского</h1>
          <p className="cs-lead">
            За 60 минут с преподавателем-методистом вы поймёте свой уровень, попробуете занятие и
            получите первый план обучения.
          </p>
          <a className="cs-btn cs-btn-w" href="#form">
            Записаться на пробный
          </a>
        </div>
        <div className={s.bubble}>
          Nǐ hǎo! <small>Здравствуйте</small>
        </div>
        <GlassHanzi text="你好" label="Иероглифы 你好, здравствуйте" className={s.glass} />
      </section>

      <section className={`cs-block ${s.tones}`}>
        <div className={s.tonesIntro}>
          <h2>Попробуйте прямо сейчас</h2>
          <p className="cs-lead">
            Один слог, четыре тона, четыре разных слова. С этого начинается первое занятие.
          </p>
        </div>
        <ToneDemo />
      </section>

      <section>
        <div className="cs-head cs-center">
          <h2>
            Четыре шага <span>за один пробный урок</span>
          </h2>
        </div>
        <div className={s.steps}>
          <article className={`cs-on ${s.stepGoal}`}>
            <div className={s.text}>
              <b>1</b>
              <h3>Диагностика цели</h3>
              <p>
                Преподаватель уточняет, зачем вам китайский. От цели зависит темп и набор
                материалов.
              </p>
            </div>
            <div className={`${s.visual} ${s.goalsBox}`}>
              <GoalChips
                options={goals.map((goal) => ({
                  value: goal.value,
                  label: (
                    <>
                      <Icon name={goal.icon} />
                      {goal.value}
                    </>
                  ),
                }))}
              />
            </div>
          </article>
          <article className={`cs-on ${s.stepLevel}`}>
            <div className={s.text}>
              <b>2</b>
              <h3>Проверка уровня</h3>
              <p>
                Уже учили китайский? Смотрим произношение, пиньинь, тоны, чтение и базовую
                грамматику. Начинаете с нуля? Объясняем маршрут HSK 1–2.
              </p>
            </div>
            <div className={s.visual}>
              <div className={s.levels} aria-hidden="true">
                {["HSK 1", "2", "3", "4", "5", "6"].map((level) => (
                  <i key={level}>{level}</i>
                ))}
              </div>
            </div>
          </article>
          <article className={s.stepLesson}>
            <div className={s.text}>
              <b>3</b>
              <h3>Мини-урок</h3>
              <p>
                Живой фрагмент занятия: как преподаватель объясняет, как исправляет ошибки и как
                работает платформа ChinaChild.
              </p>
            </div>
            <div className={s.visual}>
              <Image
                src="/studio/platform-lesson.webp"
                alt="Видеоурок на платформе ChinaChild"
                width={1700}
                height={967}
                sizes="(max-width: 760px) 110vw, 900px"
              />
            </div>
          </article>
          <article className={`cs-on ${s.stepPlan}`}>
            <div className={s.text}>
              <b>4</b>
              <h3>План на 4 недели</h3>
              <p>
                Сколько занятий в неделю, какой формат выбрать и когда реалистично выйти на
                следующий уровень.
              </p>
            </div>
            <div className={s.visual}>
              <div className={s.plan}>
                <h3>С чего обычно начинает новичок</h3>
                <ul>
                  <li>Пиньинь</li>
                  <li>Тоны</li>
                  <li>Первые 50 слов</li>
                  <li>Базовые конструкции HSK 1</li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <Essay title="Чем заканчивается пробный урок" sign={["路", "lù", "путь"]} tone="blue">
          <p className="cs-lead">
            Вы уходите не с общими словами, а с конкретным маршрутом: какой курс выбрать, сколько
            времени закладывать в неделю, какие слабые места закрыть первыми и как отслеживать
            прогресс.
          </p>
          <p>
            Если цель&nbsp;— экзамен, преподаватель покажет ближайшую ступень HSK и объяснит, какие
            задания надо тренировать: аудирование, чтение, письмо или устную часть. Если цель
            рабочая, сразу обсудим лексику под переговоры, переписку и созвоны.
          </p>
          <div className="cs-actions">
            <Link href="/courses" className="cs-btn">
              Посмотреть курсы
            </Link>
            <Link href="/chinese/hsk-test" className="cs-link">
              Пройти тест HSK
            </Link>
          </div>
        </Essay>

      <section className={`cs-block cs-on ${s.zero}`}>
        <div className="cs-photo">
          <Image
            src="/studio/photo-probnyj-urok.webp"
            alt="Смеющаяся девушка с рыжими кудрями"
            width={2200}
            height={1467}
            sizes="(max-width: 760px) 170vw, 1200px"
          />
        </div>
        <div className={s.zeroText}>
          <h2>Вы сами решаете, продолжать или нет</h2>
          <p className="cs-lead">
            Без обязательств, автосписаний и подписок. Пробный урок и консультация бесплатные.
          </p>
          <TrialButton source="free-trial-zero" />
        </div>
        <b aria-hidden="true">0 ₽</b>
      </section>

      <section id="form" className={`cs-block cs-soft ${s.form}`} data-floating-cta-suppress="true">
        <TrialForm
          intro={
            <>
              <h2>Запишитесь на бесплатный урок</h2>
              <p className={`cs-lead ${s.reason}`}>Зачем вам китайский?</p>
            </>
          }
          note={
            <div className={s.note}>
              <p>
                Отвечаем ежедневно с 09:00 до 21:00 по Москве, обычно в течение 1–2 часов. На
                ночные заявки&nbsp;— с начала следующего рабочего периода.
              </p>
              <p>
                <a href={`tel:${CONTACT_PHONE_TEL}`} className="cs-link">
                  {CONTACT_PHONE}
                </a>
                <br />
                <a href={`mailto:${CONTACT_EMAIL}`} className="cs-link">
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p>
                Школа работает по лицензии № {LICENSE_DETAILS.registrationNumber}. После оплаты
                курса при соблюдении условий закона можно оформить социальный налоговый вычет;
                фактический возврат зависит от расходов и уплаченного НДФЛ.
              </p>
            </div>
          }
        />
      </section>

      <section>
        <div className="cs-head cs-center">
          <h2>Урок проведёт преподаватель или методист школы</h2>
        </div>
        <div className={`cs-snap ${s.teachers}`}>
          {teachers.map((teacher) => (
            <figure key={teacher.slug}>
              <Link href={`/team/${teacher.slug}`} className={teacher.shape} tabIndex={-1} aria-hidden="true">
                <Image
                  src={`/studio/${teacher.image}.webp`}
                  alt={teacher.name}
                  width={900}
                  height={900}
                  sizes="(max-width: 760px) 66vw, 340px"
                />
              </Link>
              <figcaption>
                <Link href={`/team/${teacher.slug}`}>{teacher.name}</Link>
                <small>{teacher.role}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <StudioFaq title="Вопросы о пробном уроке" items={trialFaqs} schemaId="free-trial-faq-schema" />
    </StudioPage>
  );
}
