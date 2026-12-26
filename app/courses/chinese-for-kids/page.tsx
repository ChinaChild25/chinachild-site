import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Essay } from "@/components/studio/Blocks";
import CourseStudio, { courseOfferContext } from "@/components/studio/CourseStudio";
import { AgeTabs, MountainGame, Toy } from "@/components/studio/KidsParts";
import { Hanzi, Icon, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/kids.module.css";
import { INDIVIDUAL_COURSE_MODULES } from "@/lib/course-modules";
import { COURSE_PACKAGES } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import { LICENSE_DETAILS } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Китайский язык для детей от 7 лет онлайн — ChinaChild",
    description:
      `Китайский язык для детей и школьников от 7 лет онлайн: программа по возрасту, подготовка к ОГЭ и ЕГЭ, индивидуально от ${COURSE_PACKAGES.individual.priceLabel}. Бесплатный пробный урок.`,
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

const ages = [
  {
    label: "7–10",
    panel: (
      <>
        <div>
          <h3>Интерес через игру</h3>
          <p>
            В младшей школе ребёнок легко различает новые звуки и интонации. Тоны, слова и первые
            иероглифы вводим через короткие игры, картинки и разговорные ситуации.
          </p>
        </div>
        <MountainGame />
      </>
    ),
  },
  {
    label: "11–14",
    panel: (
      <>
        <div>
          <h3>Интересы и система</h3>
          <p>
            Сохраняем живой контекст — музыку, игры, дунхуа и китайский интернет — и постепенно
            добавляем учебную систему, домашние задания и цели по HSK.
          </p>
        </div>
        <Image
          src="/studio/platform-trainer.webp"
          alt="Тренажёр в личном кабинете ChinaChild"
          width={1500}
          height={970}
          sizes="(max-width: 760px) 90vw, 720px"
        />
      </>
    ),
  },
  {
    label: "15–17",
    panel: (
      <>
        <div>
          <h3>Экзамены и поступление</h3>
          <p>
            Для старшеклассников выстраиваем маршрут к HSK, ОГЭ, ЕГЭ или поступлению. Ранний старт
            даёт время набрать базу без перегрузки перед экзаменами.
          </p>
        </div>
        <div className={s.exams} aria-hidden="true">
          <span>HSK</span>
          <span>ОГЭ</span>
          <span>ЕГЭ</span>
        </div>
      </>
    ),
  },
];

const parentPoints = [
  { icon: "graph-bar-increase", text: "Раз в 4 занятия приходит отчёт: что освоено и над чем работаем" },
  { icon: "camera-video", text: "Занятия идут в браузере без Zoom, записи уроков и тренажёры хранятся в кабинете" },
  { icon: "user-feedback-heart", text: "Если не сложится с преподавателем, поменяем без вопросов" },
  { icon: "document-certificate", text: "При наличии права можно вернуть до 14\u00a0300\u00a0₽ налогового вычета" },
] as const;

// Ширина полосы показывает, как далеко ребёнок успевает к экзаменам.
const roadmap = [
  { stage: "1–2 класс", goal: "Мягкий старт: тоны на слух, пиньинь и первые фразы через игры", hsk: "Основа перед HSK 1", color: "#ffb9ae", width: "26%" },
  { stage: "3–4 класс", goal: "Базовые диалоги, первые иероглифы, 100–150 слов", hsk: "Движение к HSK 1", color: "#ff8a68", width: "26%" },
  { stage: "5–8 класс", goal: "Бытовые диалоги, чтение коротких текстов, 150–300 слов", hsk: "HSK 1–2", color: "#cdbeff", width: "76%", className: s.wide },
  { stage: "9–11 класс", goal: "Экзамены: аудирование, письменная речь и экзаменационные сценарии", hsk: "Ориентировочно HSK 2–4", color: "#d3f56b", width: "100%", className: s.full },
];

const steps = [
  { title: "Заявка и звонок", body: "Ежедневно с 09:00 до 21:00 МСК обычно отвечаем в течение 1–2 часов, уточняем возраст, цель и удобное время. Никаких автосписаний и подписок." },
  { title: "Бесплатный пробный урок", body: "60 минут онлайн: преподаватель оценивает уровень ребёнка и показывает личный кабинет — родитель видит, как устроено обучение." },
  { title: "Преподаватель и расписание", body: "Подбираем преподавателя под возраст и характер, согласуем расписание вокруг школы, кружков и часового пояса, подписываем договор." },
  { title: "Занятия и прогресс", body: "Уроки и короткая интересная домашка, которую хочется обсудить. Отчёт о прогрессе раз в 4 занятия — родитель в курсе." },
];

const { group, individual } = COURSE_PACKAGES;
const offerContext = courseOfferContext(INDIVIDUAL_COURSE_MODULES.kids);

export default function ChineseForKidsPage() {
  return (
    <CourseStudio
      breadcrumb={{ name: "Китайский для детей", path: "/courses/chinese-for-kids" }}
      facts={{
        formats: "Индивидуально или мини-группа до 5 человек",
        price: `Мини-группа — ${COURSE_PACKAGES.group.priceLabel}, индивидуальный модуль — от ${COURSE_PACKAGES.individual.priceLabel} за ${COURSE_PACKAGES.individual.lessonCount} занятий по ${COURSE_PACKAGES.individual.lessonMinutes} минут`,
      }}
      faqTitle="Родители спрашивают"
      faqs={[
        {
          question: "Есть ли у школы лицензия и с какого возраста берёте детей?",
          answer:
            `Да, у школы есть образовательная лицензия № ${LICENSE_DETAILS.registrationNumber}, её можно проверить в реестре Рособрнадзора. Берём детей с 7 лет, предварительная подготовка не нужна.`,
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
      tones={{ module: "blue", quotes: "orange", facts: "violet" }}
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
        { title: "Мини-группа или индивидуально", href: "/compare/mini-group-vs-individual" },
        { title: "Бесплатный тест на уровень HSK", href: "/chinese/hsk-test" },
        { title: "Как учить китайский с нуля", href: "/blog/how-to-learn-chinese-from-scratch" },
      ]}
    >
      <section className={`cs-block cs-on ${s.hero}`}>
        <div className={s.heroText}>
          <h1>Курс китайского языка для детей онлайн</h1>
          <p className="cs-lead">
            Индивидуально или в мини-группе для детей от 7 лет и подростков. Игровой старт для
            младших, разговорная практика и HSK 1–2 для старших.
          </p>
          <TrialButton source="chinese-for-kids-hero" course="chinese-for-kids" offerContext={offerContext} />
        </div>
        <Toy>
          <Hanzi name="wan" />
        </Toy>
      </section>

      <AgeTabs
        title="Как меняются занятия с возрастом ребёнка"
        lead="Семилетнему ребёнку, ученику средней школы и старшекласснику нужны разные темы, темп и нагрузка. Программу и преподавателя подбираем по возрасту, характеру и цели."
        tabs={ages}
      />

      <section className={s.parents}>
        <div className={s.screens}>
          <Image
            src="/studio/platform-skills.webp"
            alt="Навыки ученика в личном кабинете: говорение, фразы, лексика, аудирование"
            width={1500}
            height={656}
            sizes="(max-width: 760px) 90vw, 840px"
          />
          <Image
            src="/studio/platform-summary.webp"
            alt="Резюме урока в личном кабинете"
            width={1500}
            height={411}
            sizes="(max-width: 760px) 90vw, 720px"
          />
        </div>
        <div className={s.parentsText}>
          <h2>Родитель видит, что происходит на уроках</h2>
          <ul>
            {parentPoints.map((point) => (
              <li key={point.text}>
                <Icon name={point.icon} />
                <span>{point.text}</span>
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
                className={row.className}
                style={{ "--c": row.color, "--w": row.width } as CSSProperties}
              >
                <th scope="row">{row.stage}</th>
                <td>{row.goal}</td>
                <td>{row.hsk}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={s.footnote}>
          Сроки приблизительные, зависят от старта и регулярности занятий. ОГЭ и ЕГЭ по китайскому
          проводятся по кодификатору ФИПИ и имеют собственную структуру. Соответствие уровням HSK
          здесь&nbsp;— наш ориентир для планирования, а не официальная шкала.
        </p>
      </section>

      <section className={s.start}>
        <div className={s.startSide}>
          <h2>Как устроены занятия для школьника</h2>
          <Image
            src="/studio/photo-detyam.webp"
            alt="Девочка с рюкзаком идёт по площадке"
            width={1300}
            height={1353}
            sizes="(max-width: 760px) 92vw, 620px"
          />
        </div>
        <ol>
          {steps.map((step) => (
            <li key={step.title}>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="cs-vh">Индивидуально или в мини-группе</h2>
        <div className={s.formats}>
          <div className={s.solo}>
            <h3>Индивидуально для школьника</h3>
            <b className={s.size}>
              1<small> на 1</small>
            </b>
            <div className={s.sum}>
              <b>от {individual.priceLabel}</b>
              <p>
                {individual.lessonCount} занятий по {individual.lessonMinutes} минут за месяц. Свой
                темп, расписание под школу. Автоматического списания нет.
              </p>
            </div>
          </div>
          <div className={s.group}>
            <h3>Мини-группа</h3>
            <b className={s.size}>
              <small>до </small>5
            </b>
            <div className={s.sum}>
              <b>{group.priceLabel}</b>
              <p>
                {group.lessonCount} занятий. Живой диалог со сверстниками и поддержка группы&nbsp;— как с
                репетитором, но дешевле.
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

      <section className={s.teacher}>
        <div>
          <div>
            <h2>Кто будет учить ребёнка</h2>
            <p className="cs-lead">
              Со школьниками работает{" "}
              <Link href="/team/milena-karlova" className="cs-link">
                Милена&#8209;Мария Карлова
              </Link>
              : автор детских учебных пособий и самоучителей, преподаёт 13 лет, сертификат HSK 4.
            </p>
          </div>
          <div>
            <p>
              <Link href="/team/anastasia-ponomareva" className="cs-link">
                Анастасия Пономарёва
              </Link>{" "}
              спокойно проводит через первые тревожные недели&nbsp;— пиньинь, тоны, первые иероглифы и
              страх сказать фразу вслух. Между уроками ритм держит AI-помощник: слушает
              произношение, напоминает слабые слова и поднимает задания в тренажёре.
            </p>
            <div className="cs-actions">
              <Link href="/team" className="cs-link">
                Все преподаватели
              </Link>
              <Link href="/methodology" className="cs-link">
                Методика школы
              </Link>
            </div>
          </div>
        </div>
        <Image
          src="/studio/t-karlova.webp"
          alt="Милена-Мария Карлова, преподаватель китайского"
          width={900}
          height={900}
          sizes="(max-width: 760px) 96vw, 600px"
        />
      </section>

      <Essay title="Зачем ребёнку китайский и с чего начать" sign={["学", "xué", "учиться"]} tone="violet">
          <p className="cs-lead">
            Китайский для ребёнка&nbsp;— это не только второй иностранный. Младшим школьникам он
            развивает слух, память и интерес к другой культуре; подросткам помогает готовиться к
            HSK, ОГЭ, ЕГЭ и программам с Китаем.
          </p>
          <details className="cs-more">
            <summary>Как строится программа</summary>
            <p>
              Это полноценная лицензированная программа, которую преподаватель адаптирует под
              возраст ребёнка. Начинать можно с 7 лет. Для младших школьников урок строится
              короткими сменяющимися блоками: звук, игра, картинка, простая фраза и небольшая
              практика. По мере взросления добавляем иероглифику, системную грамматику, домашние
              задания и экзаменационные цели. Темы подбираем по возрасту&nbsp;— от игр и историй до
              музыки, технологий и дунхуа.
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
