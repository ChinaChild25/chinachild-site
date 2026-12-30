import { BlogArt } from "@/components/content/BlogArt";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { Points } from "@/components/studio/Blocks";
import { TeamGroups } from "@/components/studio/HubParts";
import { StudioFaq, StudioFinal, StudioPage, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/hubs.module.css";
import { getAllPosts } from "@/lib/blog";
import { artwork } from "@/lib/blog-art";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/site-config";

export const revalidate = false;

export const metadata: Metadata = buildMetadata({
  title: "Корпоративное обучение китайскому языку — ChinaChild",
  description:
    "Корпоративное обучение китайскому языку для сотрудников: группы до 5 человек, переговоры, переписка с поставщиками. Лицензия, договор, ЭДО, отчёты для HR.",
  path: "/corporate",
  keywords: [
    "корпоративное обучение китайскому",
    "бизнес китайский",
    "китайский для компаний",
    "корпоративный курс китайского",
    "обучение сотрудников китайскому",
    "переговоры на китайском",
    "переписка с китайскими партнёрами",
  ],
});

const FORMATS = [
  {
    hanzi: "基",
    title: "HSK 1–2 для команды",
    description:
      "Базовая программа для сотрудников, которые впервые сталкиваются с китайским. 80 занятий, разговорный уровень за 6 месяцев, мини-группа до 5 человек.",
    href: "/courses/business-chinese",
    cta: "Подробнее о курсе",
  },
  {
    hanzi: "谈",
    title: "Переговорщики и закупщики",
    description:
      "Углублённый курс для тех, кто ведёт переговоры с китайской стороной. Лексика контрактов, торговые термины, культурные паттерны, отказ без потери лица.",
    href: "/blog/business-chinese-online-courses",
    cta: "Кейсы импортёров",
  },
  {
    hanzi: "信",
    title: "Письменный регистр и WeChat",
    description:
      "Деловая переписка, шаблоны писем, общение в WeChat, грамотный отказ, эскалация. Подходит для логистики и закупок.",
    href: "/courses/business-chinese",
    cta: "Записаться на демо",
  },
];

const ADVANTAGES = [
  {
    icon: "document-certificate",
    title: "Образовательная лицензия",
    body:
      "Л035-01298-77/04021301 от Департамента образования и науки г. Москвы. Закрывающие документы для бухгалтерии — без вопросов.",
  },
  {
    icon: "graph-bar-increase",
    title: "Отчёты HR раз в месяц",
    body:
      "Прогресс по каждому сотруднику: посещаемость, итоги модулей, рекомендации преподавателя. Формат — Excel или CSV, на выбор.",
  },
  {
    icon: "fill-and-sign",
    title: "ЭДО через Контур / Диадок",
    body:
      "Подписываем договоры и акты по ЭДО — никаких бумажных оригиналов. Для крупных команд есть рамочные договоры.",
  },
  {
    icon: "calendar-check",
    title: "Гибкий график под команду",
    body:
      "Уроки в удобное для команды время: рабочие часы, после работы или сплит — например, 50% индивидуально, 50% в группе.",
  },
  {
    icon: "wallet",
    title: "Налоговый вычет и компенсация",
    body:
      "Сотрудники могут вернуть 13% НДФЛ как за обучение себя или ребёнка — это работает и при корпоративном обучении.",
  },
  {
    icon: "user-podcast",
    title: "Носитель путунхуа",
    body:
      "Чжао Ли (носитель путунхуа, родом из Хэбэя) ведёт занятия по живой речи — обязательная часть программ для переговорщиков.",
  },
] as const;

const FAQ = [
  {
    question: "Как проходят курсы китайского для сотрудников?",
    answer:
      "Онлайн, в личном кабинете: живые уроки в группах до 5 человек, записи занятий, задания и словарный тренажёр. До старта проверяем уровень каждого, поэтому новички и те, кто уже учил китайский, занимаются отдельно.",
  },
  {
    question: "С какой команды имеет смысл начинать?",
    answer:
      "Минимальная мини-группа — 3 человека, максимальная — 5. Команды от 10 сотрудников разбиваем на две параллельные группы с общим менеджером. Если команда меньше 3 — берём индивидуальные занятия с гибким бюджетом.",
  },
  {
    question: "Можно ли начать обучение в течение месяца?",
    answer:
      "Да. Запуск — 2–3 недели от подписания договора. Мы успеваем согласовать программу, провести входное тестирование сотрудников, подобрать преподавателя и собрать расписание.",
  },
  {
    question: "Какие документы выдаём по итогам?",
    answer:
      "Договор на оказание образовательных услуг, акт о выполнении услуг, опционально — сертификат для каждого сотрудника по итогам модуля. Все документы — с лицензией школы.",
  },
  {
    question: "Что с НДС и закрывающими документами?",
    answer:
      "Школа работает по УСН без НДС, но как лицензированное образовательное учреждение. Закрывающие документы — акт и счёт-фактура без НДС. Это работает для большинства корпоративных контрактов.",
  },
  {
    question: "Есть ли пробное занятие для команды?",
    answer:
      "Да, обязательно. Перед заключением договора проводим бесплатный пробный урок для команды (45 минут), на котором преподаватель оценивает уровни, цели и обсуждает программу.",
  },
  {
    question: "Можно ли выкупить только модуль «переговоры»?",
    answer:
      "Да. Помимо полного курса HSK 1–2 мы делаем короткие модули по 8–16 занятий: переговоры, переписка, презентации, выезд в Китай. Подходит, если у команды уже есть база.",
  },
];

export default async function CorporateHub() {
  const posts = await getAllPosts();
  const businessPost = posts.find(
    (p) => p.slug === "business-chinese-online-courses",
  );

  const serviceGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${absoluteUrl("/corporate")}#service`,
        serviceType: "Корпоративное обучение китайскому языку",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Russia" },
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Компании и команды",
        },
        url: absoluteUrl("/corporate"),
        description:
          "Программы HSK 1–2 для команд, обучение переговорщиков и закупщиков, деловая переписка. Лицензия Москвы, ЭДО, закрывающие документы.",
        offers: {
          "@type": "Offer",
          url: absoluteUrl("/corporate"),
          priceCurrency: "RUB",
          availability: "https://schema.org/InStock",
          businessFunction: "https://purl.org/goodrelations/v1#ProvideService",
        },
      },
    ],
  };

  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Бизнесу", path: "/corporate" },
      ]}
    >
      <JsonLd data={serviceGraph} id="corporate-service-graph" />

      <section className={`cs-block cs-on ${s.company}`}>
        <div>
          <h1>Корпоративное обучение китайскому языку</h1>
          <p className="cs-lead">
            Учим сотрудников под задачи компании: базовый курс{" "}
            <span className="cs-nowrap">HSK 1–2</span>, переговоры, закупки и деловая переписка. Для
            бухгалтерии&nbsp;— договор, акты и ЭДО, для HR&nbsp;— ежемесячный отчёт.
          </p>
          <div className="cs-actions">
            <TrialButton source="corporate-hero" course="business-chinese">
              Заявка для команды
            </TrialButton>
            <Link href="/courses/business-chinese" className="cs-btn cs-btn-s">
              Курс бизнес-китайского
            </Link>
          </div>
        </div>
        <TeamGroups />
      </section>

      <section>
        <div className="cs-head">
          <h2>Три формата под задачи бизнеса</h2>
        </div>
        <ul className={s.formats}>
          {FORMATS.map((format) => (
            <li key={format.title}>
              {format.href.startsWith("/blog/") ? (
                <BlogArt slug={format.href.slice(6)} />
              ) : (
                <b lang="zh" aria-hidden="true">{format.hanzi}</b>
              )}
              <h3>{format.title}</h3>
              <p>{format.description}</p>
              <Link href={format.href} className="cs-btn cs-btn-s">
                {format.cta}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="cs-head">
          <h2>Почему компании выбирают ChinaChild</h2>
        </div>
        <Points items={ADVANTAGES} tone="violet" />
      </section>

      {businessPost ? (
        <section className={`cs-block ${s.case}`}>
          <div>
            <h2>Как импортёр электроники окупил курс за 4 месяца</h2>
            <p>
              Команда из 8 человек прошла программу HSK 1–2 с уклоном в переговоры. Через 4 месяца
              сократили расходы на переводчика, начали вести предварительные переговоры с поставщиками
              напрямую&nbsp;— и обнаружили скидки, которые посредник не показывал. Полный кейс с цифрами&nbsp;— в
              статье.
            </p>
            <Link href={`/blog/${businessPost.slug}`} className="cs-btn cs-btn-s">
              Прочитать кейс
            </Link>
          </div>
          {/* The case stays dark in both themes. Reuse the transparent layer of the cover. */}
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-encoded responsive WebPs */}
          <img
            src="/blog-art/freight-dark-768.webp"
            srcSet="/blog-art/freight-dark-320.webp 320w, /blog-art/freight-dark-768.webp 768w, /blog-art/freight-dark-1536.webp 1536w"
            sizes="(max-width: 760px) calc(100vw - 72px), (max-width: 1520px) 46vw, 690px"
            width={1536}
            height={672}
            alt={artwork.freight.alt}
            loading="lazy"
            decoding="async"
          />
        </section>
      ) : null}

      <section>
        <div className="cs-head">
          <h2>Стоимость</h2>
          <p>
            Подробную смету готовим после первой встречи: разбираем задачу команды, формат, расписание,
            документооборот. Это бесплатно и без обязательств.
          </p>
        </div>
        <div className={s.cost}>
          <div>
            <h3>Базовая программа HSK 1–2</h3>
            <b>от 250&nbsp;000&nbsp;₽</b>
            <p>
              За мини-группу до 5 человек, 80 занятий, программа лицензирована. Стоимость зависит от
              размера команды, графика и формата (онлайн или гибрид).
            </p>
          </div>
          <div>
            <h3>Модуль «Переговоры» или «Переписка»</h3>
            <b>от 120&nbsp;000&nbsp;₽</b>
            <p>
              За группу. Короткая программа на 8–16 занятий для команд, у которых уже есть HSK 1–2. Цена
              включает разбор реальных кейсов команды.
            </p>
          </div>
        </div>
      </section>

      <StudioFaq title="Частые вопросы HR-директоров" items={FAQ} schemaId="corporate-faq-schema" />

      <StudioFinal
        title="Подобрать программу под вашу команду"
        text="Расскажите про задачу — размер команды, цель, сроки, формат. В течение рабочего дня вернёмся с предварительной программой и сметой. Без обязательств."
        pattern={["hui", "#2b3d28", "#d3f56b"]}
        background="#eef4d9"
        source="corporate-hub-cta"
        course="business-chinese"
        button="Заявка для команды"
      />
    </StudioPage>
  );
}
