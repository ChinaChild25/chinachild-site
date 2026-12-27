import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Essay } from "@/components/studio/Blocks";
import CourseStudio, { courseOfferContext } from "@/components/studio/CourseStudio";
import { Laptop } from "@/components/studio/Devices";
import { SideSteps } from "@/components/studio/Flow";
import { MountainGame, Toy } from "@/components/studio/KidsParts";
import { Hanzi, Icon, Team, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/kids.module.css";
import { INDIVIDUAL_COURSE_MODULES } from "@/lib/course-modules";
import { COURSE_PACKAGES } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import { LICENSE_DETAILS } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Китайский язык для детей от 7 лет онлайн — ChinaChild",
    description: `Китайский язык для детей и школьников от 7 лет онлайн: программа по возрасту, подготовка к ОГЭ и ЕГЭ, индивидуально от ${COURSE_PACKAGES.individual.priceLabel}. Бесплатный пробный урок.`,
    path: "/courses/chinese-for-kids",
    keywords: [
      "китайский язык для детей",
      "китайский для школьников",
      "китайский для детей от 7 лет",
      "китайский для детей онлайн",
      "китайский для подростков",
      "ОГЭ китайский язык",
      "ЕГЭ китайский язык",
    ],
  });
}

// Столбики ростомера: чем старше ребёнок, тем выше столбик и крупнее цель.
const ages = [
  {
    label: "7–10",
    title: "Интерес через игру",
    text: "В младшей школе ребёнок легко различает новые звуки и интонации. Тоны, слова и первые иероглифы вводим через короткие игры, картинки и разговорные ситуации.",
    picture: <MountainGame />,
  },
  {
    label: "11–14",
    title: "Интересы и система",
    text: "Сохраняем живой контекст — музыку, игры, дунхуа и китайский интернет — и постепенно добавляем учебную систему, домашние задания и цели по HSK.",
    picture: <Laptop screen="trainer" sizes="(max-width: 760px) 86vw, 420px" />,
  },
  {
    label: "15–17",
    title: "Экзамены и поступление",
    text: "Для старшеклассников выстраиваем маршрут к HSK, ОГЭ, ЕГЭ или поступлению. Ранний старт даёт время набрать базу без перегрузки перед экзаменами.",
    picture: (
      <div className={s.exams} aria-hidden="true">
        <span>HSK</span>
        <span>ОГЭ</span>
        <span>ЕГЭ</span>
      </div>
    ),
  },
];

const parentPoints = [
  {
    icon: "graph-bar-increase",
    text: "Раз в 4 занятия приходит отчёт: что освоено и над чем работаем",
  },
  {
    icon: "camera-video",
    text: "Занятия идут в браузере без Zoom, записи уроков и тренажёры хранятся в кабинете",
  },
  {
    icon: "user-feedback-heart",
    text: "Если не сложится с преподавателем, поменяем без вопросов",
  },
  {
    icon: "document-certificate",
    text: "При наличии права можно вернуть до 14\u00a0300\u00a0₽ налогового вычета",
  },
] as const;

// fill — докуда закрашена строка: чем старше класс, тем дальше.
const roadmap = [
  {
    stage: "1–2 класс",
    goal: "Мягкий старт: тоны на слух, пиньинь и первые фразы через игры",
    hsk: "Основа перед HSK 1",
    color: "#ffb9ae",
    fill: "28%",
  },
  {
    stage: "3–4 класс",
    goal: "Базовые диалоги, первые иероглифы, 100–150 слов",
    hsk: "Движение к HSK 1",
    color: "#ff8a68",
    fill: "28%",
  },
  {
    stage: "5–8 класс",
    goal: "Бытовые диалоги, чтение коротких текстов, 150–300 слов",
    hsk: "HSK 1–2",
    color: "#cdbeff",
    fill: "77%",
  },
  {
    stage: "9–11 класс",
    goal: "Экзамены: аудирование, письменная речь и экзаменационные сценарии",
    hsk: "Ориентировочно HSK 2–4",
    color: "#d3f56b",
    fill: "100%",
  },
];

const steps = [
  {
    title: "Заявка и звонок",
    body: "Ежедневно с 09:00 до 21:00 МСК обычно отвечаем в течение 1–2 часов, уточняем возраст, цель и удобное время. Никаких автосписаний и подписок.",
  },
  {
    title: "Бесплатный пробный урок",
    body: "60 минут онлайн: преподаватель оценивает уровень ребёнка и показывает личный кабинет — родитель видит, как устроено обучение.",
  },
  {
    title: "Преподаватель и расписание",
    body: "Подбираем преподавателя под возраст и характер, согласуем расписание вокруг школы, кружков и часового пояса, подписываем договор.",
  },
  {
    title: "Занятия и прогресс",
    body: "Уроки и короткая интересная домашка, которую хочется обсудить. Отчёт о прогрессе раз в 4 занятия — родитель в курсе.",
  },
];

const { group, individual } = COURSE_PACKAGES;
const offerContext = courseOfferContext(INDIVIDUAL_COURSE_MODULES.kids);

export default function ChineseForKidsPage() {
  return (
    <CourseStudio
      breadcrumb={{
        name: "Китайский для детей",
        path: "/courses/chinese-for-kids",
      }}
      facts={{
        formats: "Индивидуально или мини-группа до 5 человек",
        prices: [
          [
            `Индивидуально, ${COURSE_PACKAGES.individual.lessonCount} занятий по ${COURSE_PACKAGES.individual.lessonMinutes} минут`,
            `от ${COURSE_PACKAGES.individual.priceLabel}`,
          ],
          [
            `Мини-группа до 5 человек, ${COURSE_PACKAGES.group.lessonCount} занятий`,
            COURSE_PACKAGES.group.priceLabel,
          ],
        ],
      }}
      faqTitle="Родители спрашивают"
      faqs={[
        {
          question: "Есть ли у школы лицензия и с какого возраста берёте детей?",
          answer: `Да, у школы есть образовательная лицензия № ${LICENSE_DETAILS.registrationNumber}, её можно проверить в реестре Рособрнадзора. Берём детей с 7 лет, предварительная подготовка не нужна.`,
        },
        {
          question: "Чем ребёнок занимается между уроками?",
          answer:
            "Занятия и практика проходят на собственной платформе школы: там записи уроков, задания, словарный тренажёр и AI-тренажёр, который разбирает тоны по записи голоса. Ученикам от 13 лет с оплаченным курсом доступно и мобильное приложение ChinaChild.",
        },
        {
          question: "С какого возраста и класса подходит курс?",
          answer:
            "С 7 лет. В младшей школе занятия строятся через игру, наглядные материалы и короткие задания; подросткам добавляем системную грамматику, иероглифику и подготовку к HSK или школьным экзаменам.",
        },
        {
          question: "Сколько стоит детский курс китайского?",
          answer:
            "Индивидуальный модуль для ребёнка от 7 лет — от 17 990 ₽ за один месяц: 8 занятий по 60 минут с русскоязычным преподавателем. Это базовая цена; при преподавателе-носителе или сжатых сроках стоимость выше. После него можно продолжить обучение, отдельно оплатив следующий модуль. Это не подписка и не рассрочка; автоматического списания и обязательной покупки следующих модулей нет. Мини-группа до 5 человек — 15 990 ₽ за 8 занятий.",
        },
        {
          question: "Как проходят занятия и видит ли родитель прогресс?",
          answer:
            "Занятия идут онлайн в браузере, без установки Zoom. Все лекции, тесты и видеозаписи сохраняются в личном кабинете, а раз в 4 урока родитель получает отчёт о прогрессе — что освоено и над чем работаем.",
        },
        {
          question: "Есть ли домашнее задание?",
          answer:
            "Да, но оно короткое и связано с темой урока. Мы стараемся, чтобы домашняя работа была интересной и её хотелось обсудить на следующем занятии, а не превращалась в стопку текстов.",
        },
        {
          question: "Можно ли вернуть налоговый вычет за ребёнка?",
          answer:
            "При наличии права на социальный вычет можно вернуть до 14 300 ₽ за обучение каждого ребёнка. Лимит расходов 110 000 ₽ на ребёнка общий для обоих родителей; фактический возврат зависит от расходов и уплаченного НДФЛ. Документы выдаём.",
        },
        {
          question: "Подойдёт ли курс для подготовки к ОГЭ или ЕГЭ по китайскому?",
          answer:
            "Курс даёт прочную языковую базу HSK 1–2 и дальше — уровень, ориентировочно соответствующий требованиям ОГЭ и ЕГЭ. При этом сами экзамены проводятся по кодификатору ФИПИ со своей структурой: мы выстраиваем программу под эту цель, а соответствие HSK используем как ориентир для планирования.",
        },
        {
          question: "Нужен ли ребёнку преподаватель-носитель?",
          answer:
            "На старте важнее русскоязычный методист: он ставит фонетику и объясняет грамматику понятным языком. Носитель путунхуа подключается позже — для живой речи и разговорной практики, когда у ребёнка есть база.",
        },
        {
          question: "Можно ли начать с полного нуля?",
          answer:
            "Да, большинство школьников приходят без подготовки. Преподаватель начинает с пиньиня и тонов, постепенно вводит иероглифы и доводит ребёнка до разговорного уровня HSK 1–2.",
        },
      ]}
      schemaCourse={{
        slug: "chinese-for-kids",
        title: "Китайский язык для детей от 7 лет онлайн",
        href: "/courses/chinese-for-kids",
        level: "HSK 1–2",
        duration: "От 1 месяца",
        format: "Индивидуально или мини-группа",
        price: "от 15 990 ₽",
        priceValue: "15990",
        description:
          "Лицензированный курс китайского языка для детей от 7 лет и подростков. Программа HSK 1–2, разговорный уровень примерно за полгода, подготовка к ОГЭ/ЕГЭ.",
        audience: "Дети от 7 лет и подростки",
        outcome: "Разговорный уровень и подготовка к сертификату HSK 1–2",
        teaches: [
          "Постановка тонов и произношения",
          "Иероглифика и пиньинь",
          "Базовая грамматика и диалоги",
          "Подготовка к ОГЭ и ЕГЭ по китайскому",
          "Подготовка к HSK 1–2",
        ],
        prerequisites: "Возраст от 7 лет. Предварительная подготовка не требуется.",
        credentialAwarded: "Подготовка к сертификату HSK 1 и HSK 2.",
        timeRequiredIso: "PT60H",
        instructorSlug: "milena-karlova",
      }}
      individualModule={INDIVIDUAL_COURSE_MODULES.kids}
      tones={{ module: "blue", facts: "violet", links: "orange" }}
      final={{
        title: "Пусть попробует",
        text: "60 минут онлайн: преподаватель оценит уровень ребёнка, покажет личный кабинет и формат занятий. Решение продолжать — за вами, без давления и автосписаний.",
        pattern: ["mi", "#2b3d28", "#d3f56b"],
        background: "#eefabf",
      }}
      related={[
        { title: "Подготовка к HSK 1–6", href: "/courses/hsk-preparation" },
        { title: "Онлайн-курсы китайского", href: "/courses/online-chinese" },
        { title: "Репетитор китайского 1 на 1", href: "/repetitor-kitayskogo" },
        {
          title: "Мини-группа или индивидуально",
          href: "/compare/mini-group-vs-individual",
        },
        { title: "Бесплатный тест на уровень HSK", href: "/chinese/hsk-test" },
        {
          title: "Как учить китайский с нуля",
          href: "/blog/how-to-learn-chinese-from-scratch",
        },
      ]}
    >
      <section className={`cs-block cs-on ${s.hero}`}>
        <div className={s.heroText}>
          <h1>Курс китайского языка для детей онлайн</h1>
          <p className="cs-lead">
            Индивидуально или в мини-группе для детей от 7 лет и подростков. Игровой старт для
            младших, разговорная практика и HSK 1–2 для старших.
          </p>
          <TrialButton
            source="chinese-for-kids-hero"
            course="chinese-for-kids"
            offerContext={offerContext}
          />
        </div>
        <Toy>
          <Hanzi name="wan" />
        </Toy>
      </section>

      <section className={s.ages}>
        <div className={s.agesHead}>
          <h2>Как меняются занятия с возрастом ребёнка</h2>
          <p>
            Семилетнему ребёнку, ученику средней школы и старшекласснику нужны разные темы, темп и
            нагрузка. Программу и преподавателя подбираем по возрасту, характеру и цели.
          </p>
        </div>
        {ages.map((age) => (
          <div key={age.label} className={`cs-on ${s.age}`}>
            <b>
              {age.label} <small>лет</small>
            </b>
            <h3>{age.title}</h3>
            <p>{age.text}</p>
            {age.picture}
          </div>
        ))}
      </section>

      <section className={s.parents}>
        <h2>Родитель видит, что происходит на уроках</h2>
        <div className={s.scene}>
          <Laptop
            screen="progress"
            alt="Успеваемость ребёнка в личном кабинете: говорение, лексика, грамматика, чтение"
            sizes="(max-width: 760px) 92vw, 820px"
          />
          <ul>
            {parentPoints.map((point) => (
              <li key={point.text} className="cs-on">
                <Icon name={point.icon} />
                {point.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`cs-block ${s.classes}`}>
        <h2>
          Класс, уровень <span>и подготовка к ОГЭ и ЕГЭ</span>
        </h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Класс</th>
              <th scope="col">Что умеет ребёнок</th>
              <th scope="col">Ориентир по HSK</th>
            </tr>
          </thead>
          <tbody>
            {roadmap.map((row) => (
              <tr
                key={row.stage}
                data-fill={row.fill}
                style={{ "--c": row.color, "--w": row.fill } as CSSProperties}
              >
                <th scope="row">{row.stage}</th>
                <td>{row.goal}</td>
                <td>{row.hsk}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Сроки приблизительные, зависят от старта и регулярности занятий. ОГЭ и ЕГЭ по китайскому
          проводятся по кодификатору ФИПИ и имеют собственную структуру. Соответствие уровням HSK
          здесь&nbsp;— наш ориентир для планирования, а не официальная шкала.
        </p>
      </section>

      <SideSteps items={steps} tone="orange">
        <h2>Как устроены занятия для школьника</h2>
        <Image
          className={s.schoolgirl}
          src="/studio/photo-detyam.webp"
          alt="Девочка с рюкзаком идёт по площадке"
          width={1300}
          height={1353}
          sizes="(max-width: 760px) 92vw, 620px"
        />
      </SideSteps>

      <section>
        <h2>Индивидуально или в мини-группе</h2>
        <div className={s.formats}>
          <div>
            <h3>Индивидуально для школьника</h3>
            <span aria-hidden="true">
              1<small> на 1</small>
            </span>
            <div>
              <b>от {individual.priceLabel}</b>
              <p>
                {individual.lessonCount} занятий по {individual.lessonMinutes} минут за месяц. Свой
                темп, расписание под школу. Автоматического списания нет.
              </p>
            </div>
          </div>
          <div>
            <h3>Мини-группа до 5 человек</h3>
            <span aria-hidden="true">
              <small>до </small>5
            </span>
            <div>
              <b>{group.priceLabel}</b>
              <p>
                {group.lessonCount} занятий. Живой диалог со сверстниками и поддержка группы&nbsp;—
                как с репетитором, но дешевле.
              </p>
            </div>
          </div>
        </div>
        <div className={s.formatsNote}>
          <p>
            Цена закрепляется в договоре до старта.{" "}
            <Link href="/compare/mini-group-vs-individual" className="cs-link">
              Сравнить форматы
            </Link>{" "}
            или{" "}
            <Link href="/price" className="cs-link">
              посмотреть все цены
            </Link>
            .
          </p>
          <p>
            При наличии права родитель может вернуть до 14&nbsp;300&nbsp;₽ за обучение ребёнка.
            Лимит общий для обоих родителей, сумма зависит от расходов и уплаченного НДФЛ. Помогаем
            с документами.
          </p>
        </div>
      </section>

      <section>
        <div className="cs-head">
          <h2>Кто будет учить ребёнка</h2>
        </div>
        <Team
          people={[
            {
              slug: "milena-karlova",
              text: "Работает со школьниками: автор детских учебных пособий и самоучителей, преподаёт 13 лет, сертификат HSK 4.",
            },
            {
              slug: "anastasia-ponomareva",
              text: "Спокойно проводит через первые тревожные недели — пиньинь, тоны, первые иероглифы и страх сказать фразу вслух.",
            },
          ]}
          helper={{
            title: "AI-помощник",
            text: "Держит ритм между уроками: слушает произношение, напоминает слабые слова и поднимает задания в тренажёре.",
          }}
        />
        <div className="cs-actions">
          <Link href="/team" className="cs-link">
            Все преподаватели
          </Link>
          <Link href="/methodology" className="cs-link">
            Методика школы
          </Link>
        </div>
      </section>

      <Essay
        title="Зачем ребёнку китайский и с чего начать"
        sign={["学", "xué", "учиться"]}
        tone="violet"
      >
        <p className="cs-lead">
          Китайский для ребёнка&nbsp;— это не только второй иностранный. Младшим школьникам он
          развивает слух, память и интерес к другой культуре; подросткам помогает готовиться к HSK,
          ОГЭ, ЕГЭ и программам с Китаем.
        </p>
        <details className="cs-more">
          <summary>Как строится программа</summary>
          <p>
            Это полноценная лицензированная программа, которую преподаватель адаптирует под возраст
            ребёнка. Начинать можно с 7 лет. Для младших школьников урок строится короткими
            сменяющимися блоками: звук, игра, картинка, простая фраза и небольшая практика. По мере
            взросления добавляем иероглифику, системную грамматику, домашние задания и
            экзаменационные цели. Темы подбираем по возрасту&nbsp;— от игр и историй до музыки,
            технологий и дунхуа.
          </p>
          <p>
            Программа HSK 1–2 ведёт от пиньиня и тонов к разговорной базе примерно за полгода
            регулярных занятий, а родитель видит прогресс в кабинете и получает отчёт каждые
            несколько уроков. Если сомневаетесь в уровне — начните с{" "}
            <Link href="/chinese/hsk-test" className="cs-link">
              бесплатного теста на уровень HSK
            </Link>
            .
          </p>
        </details>
      </Essay>
    </CourseStudio>
  );
}
