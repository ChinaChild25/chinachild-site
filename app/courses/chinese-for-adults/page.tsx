import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PhraseWords, Week, type PhraseWord } from "@/components/studio/AdultsParts";
import CourseStudio, { courseOfferContext } from "@/components/studio/CourseStudio";
import { Essay } from "@/components/studio/Blocks";
import { Hands } from "@/components/studio/Devices";
import { Phrases } from "@/components/studio/ExamParts";
import { PlateSteps } from "@/components/studio/Flow";
import { Icon, Team, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/adults.module.css";
import { INDIVIDUAL_COURSE_MODULES } from "@/lib/course-modules";
import { COURSE_PACKAGES } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Китайский язык для взрослых: онлайн-курс с нуля | ChinaChild",
    description:
      `Курс китайского языка для взрослых с нуля: тоны, пиньинь, разговорная речь. Группа до 5 человек за ${COURSE_PACKAGES.group.priceLabel} или индивидуально. Бесплатный пробный урок.`,
    path: "/courses/chinese-for-adults",
    keywords: [
      "китайский язык для взрослых",
      "китайский с нуля онлайн",
      "разговорный китайский онлайн",
      "курсы китайского для взрослых",
      "учить китайский взрослому",
      "китайский для начинающих взрослых",
      "HSK для взрослых",
    ],
  });
}

const phrase: PhraseWord[] = [
  { hanzi: "我", pinyin: "wǒ", ru: "я" },
  { hanzi: "想", pinyin: "xiǎng", ru: "хочу" },
  { hanzi: "买", pinyin: "mǎi", ru: "купить" },
  { hanzi: "一张", pinyin: "yì zhāng", ru: "один" },
  { hanzi: "去北京的", pinyin: "qù Běijīng de", ru: "до Пекина" },
  { hanzi: "火车票", pinyin: "huǒchē piào", ru: "билет на поезд" },
];

const milestones = [
  { chinese: "你好，我叫……", pinyin: "Nǐ hǎo, wǒ jiào……", russian: "«Здравствуйте, меня зовут…» — знакомство с первых уроков." },
  { chinese: "我想买一张去北京的火车票。", pinyin: "Wǒ xiǎng mǎi yì zhāng qù Běijīng de huǒchē piào.", russian: "«Хочу купить билет на поезд до Пекина» — бытовые ситуации HSK 1–2." },
  { chinese: "这个菜很好吃，但是有点儿辣。", pinyin: "Zhège cài hěn hǎochī, dànshì yǒudiǎnr là.", russian: "«Очень вкусно, но немного остро» — поддержать диалог на HSK 2." },
];

const fears = [
  { fear: "Тоны невозможно поставить", reality: "Тоны — это не музыкальный слух, а повторяемые паттерны. AI-тренажёр в личном кабинете слушает вашу запись, показывает, на каком слоге сбивается тон, и подбирает упражнение под конкретную ошибку." },
  { fear: "Иероглифы нереально запомнить", reality: "Это не зубрёжка, а интервальные повторения. Для HSK 1 нужно около 150 иероглифов — их учат через ассоциации и порядок черт, по 3–5 знаков за урок, с возвратами в тренажёре." },
  { fear: "Нет времени", reality: "Нужно 4–6 часов в неделю: 1–2 занятия плюс короткий тренажёр в день. Расписание подстраивается под рабочую неделю, а групповые уроки записываются — пропустили, посмотрели позже." },
];

const audience = [
  { icon: "circle-clock", title: "«Уже поздно в 30, 40, 50»", body: "Возраст — не помеха: взрослые быстрее видят структуру языка и системно строят связи. Вы занимаетесь в своём темпе, без гонки с группой школьников." },
  { icon: "high-speed-train-side", title: "Путешествия и переезд", body: "Готовитесь к поездке, ВНЖ или жизни в Китае: разбираем транспорт, кафе, аптеку, документы, простой разговор с местными." },
  { icon: "bag-suitcase-4", title: "Работа с Китаем", body: "Общаетесь с поставщиками или партнёрами: база HSK 1–2 плюс лексика под ваши задачи. Для команд есть отдельный корпоративный формат." },
] as const;

const steps = [
  { title: "Заявка и звонок куратора", body: "Ежедневно с 09:00 до 21:00 МСК обычно отвечаем в течение 1–2 часов. Уточняем цель, уровень и удобное время. Никаких автосписаний и подписок." },
  { title: "Бесплатный пробный урок", body: "60 минут с преподавателем онлайн. Проверяем фонетику и базу, показываем личный кабинет и тренажёр. Решение продолжать — после урока, без давления." },
  { title: "Подбор формата и преподавателя", body: "Выбираем мини-группу до 5 человек или индивидуальные занятия, согласуем расписание и подписываем договор. После оплаты — доступ ко всем материалам платформы." },
  { title: "Занятия и практика между ними", body: "Говорим, читаем, разбираем грамматику и иероглифы. Между уроками — AI-разбор тонов и словарный тренажёр. Каждые 4 занятия — короткий чек-пойнт прогресса." },
];

const { group, individual, introduction } = COURSE_PACKAGES;
const offerContext = courseOfferContext(INDIVIDUAL_COURSE_MODULES.adults);

export default function ChineseForAdultsPage() {
  return (
    <CourseStudio
      breadcrumb={{ name: "Китайский для взрослых", path: "/courses/chinese-for-adults" }}
      facts={{
        folder: "side",
        formats: "Мини-группа до 5 человек, индивидуально или самостоятельно",
        prices: [
          [`Индивидуально, ${COURSE_PACKAGES.individual.lessonCount} занятий по ${COURSE_PACKAGES.individual.lessonMinutes} минут`, `от ${COURSE_PACKAGES.individual.priceLabel}`],
          [`Мини-группа до 5 человек, ${COURSE_PACKAGES.group.lessonCount} занятий`, COURSE_PACKAGES.group.priceLabel],
          [`Самостоятельно, ${COURSE_PACKAGES.introduction.lessonCount} урока`, COURSE_PACKAGES.introduction.priceLabel],
        ],
      }}
      faqTitle="Взрослые спрашивают"
      faqs={[
        {
          question: "С какого уровня можно начать?",
          answer:
            "С нуля. Если вы никогда раньше не учили китайский — мы берём вас на старт программы HSK 1. Если база уже есть, пройдите бесплатный тест на уровень HSK на сайте, и преподаватель уточнит точку входа на пробном занятии.",
        },
        {
          question: "Сколько часов в неделю реально нужно?",
          answer:
            "4–6 часов: 1–2 живых занятия по 60 минут плюс 20–30 минут самостоятельной работы в тренажёре каждый день. Это базовый темп, при котором программа HSK 1–2 проходится примерно за полгода.",
        },
        {
          question: "Не поздно ли начинать в 40 или 50 лет?",
          answer:
            "Нет. Взрослые быстрее видят структуру языка и системно строят связи между правилами. Вы занимаетесь в своём темпе, без сравнения с группой школьников, а произношение ставится через микрофон с AI-разбором.",
        },
        {
          question: "Сложно ли поставить тоны?",
          answer:
            "Тоны — это не музыкальный слух, а повторяемые паттерны. AI-тренажёр в личном кабинете слушает запись и показывает, на каком слоге сбивается тон, и подбирает упражнение под конкретную ошибку.",
        },
        {
          question: "Нужно ли учить тысячи иероглифов наизусть?",
          answer:
            "Нет. Для HSK 1 нужно около 150 иероглифов, для HSK 2 — около 350. Их учат не зубрёжкой, а через ассоциации, порядок черт и интервальные повторения в тренажёре — по 3–5 знаков за урок.",
        },
        {
          question: "Сколько стоит курс и можно ли вернуть часть денег?",
          answer:
            `Самостоятельный курс «${COURSE_PACKAGES.introduction.title}» — ${COURSE_PACKAGES.introduction.priceLabel} за ${COURSE_PACKAGES.introduction.lessonCount} урока, мини-группа — 15 990 ₽. Индивидуальный модуль — от 17 990 ₽ за один месяц: 8 занятий по 60 минут. После него можно продолжить обучение, отдельно оплатив следующий модуль. Это не подписка и не рассрочка; автоматического списания и обязательной покупки следующих модулей нет. При наличии права на вычет можно вернуть до 19 500 ₽ за своё обучение.`,
        },
        {
          question: "Можно ли учиться с телефона?",
          answer:
            "Да. Личный кабинет полностью адаптирован под мобильное устройство: лекции, тесты, тренажёры и отчёты об уроках доступны с телефона, планшета или ноутбука.",
        },
        {
          question: "Что будет после курса HSK 2?",
          answer:
            "Можно продолжить обучение на платформе вплоть до HSK 6 — со сложными заданиями, интенсивной практикой и сопровождением кураторов, либо взять паузу и вернуться, когда понадобится следующий уровень.",
        },
        {
          question: "Как пройти бесплатный тест на уровень?",
          answer:
            "На сайте есть бесплатное онлайн-тестирование: 25 вопросов с вариантами ответа, по результату — рекомендация курса. Тест покрывает уровни HSK 1–4 и помогает понять, с чего начать.",
        },
      ]}
      schemaCourse={{
        slug: "chinese-for-adults",
        title: "Китайский язык для взрослых онлайн",
        href: "/courses/chinese-for-adults",
        level: "HSK 1–2",
        duration: "6 месяцев",
        format: "Мини-группа или индивидуально",
        price: `от ${COURSE_PACKAGES.introduction.priceLabel}`,
        priceValue: String(COURSE_PACKAGES.introduction.priceRub),
        description:
          "Лицензированный курс китайского языка для взрослых без подготовки. Разговорный уровень и подготовка к сертификату HSK 2 по программе на 6 месяцев.",
        audience: "Взрослые с нуля",
        outcome: "Разговорный уровень и подготовка к HSK 2",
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
      }}
      individualModule={INDIVIDUAL_COURSE_MODULES.adults}
      tones={{ module: "violet", facts: "lime" }}
      final={{
        title: "Начните с первого тона",
        text: "60 минут с преподавателем онлайн: проверим фонетику, обсудим цель и покажем личный кабинет. Никаких автосписаний и подписок — продолжать или нет, решаете вы.",
        pattern: ["hui", "#1f5bff", "#cfe3ff"],
        background: "#e3eeff",
      }}
      related={[
        { title: "Подготовка к HSK 1–6", href: "/courses/hsk-preparation" },
        { title: "Онлайн-курсы китайского", href: "/courses/online-chinese" },
        { title: "Репетитор китайского 1 на 1", href: "/repetitor-kitayskogo" },
        { title: "Мини-группа или индивидуально", href: "/compare/mini-group-vs-individual" },
        { title: "Бесплатный тест на уровень HSK", href: "/chinese/hsk-test" },
        { title: "Сколько времени учить китайский", href: "/blog/how-long-to-learn-chinese" },
      ]}
    >
      <section className={`cs-block ${s.hero}`}>
        <div>
          <h1>Китайский язык для взрослых онлайн с нуля</h1>
          <div className={s.action}>
            <TrialButton source="chinese-for-adults-hero" course="chinese-for-adults" offerContext={offerContext} light />
            <p className="cs-lead">
              С первых тонов до простого разговора по лицензированной программе HSK 1–2. Для тех,
              кто никогда не открывал учебник китайского.
            </p>
          </div>
        </div>
        <div>
          <PhraseWords words={phrase} />
          <div className={s.phraseNote}>
            <span>Эту фразу вы скажете на HSK 1–2. Порядок слов почти как в русском.</span>
            <span>Нажмите на слово и послушайте</span>
          </div>
        </div>
      </section>

      <section className={s.fears}>
        <div className={`cs-head ${s.fearsHead}`}>
          <h2>
            Три страха новичка <span>и как на самом деле</span>
          </h2>
        </div>
        {fears.map((item, index) => (
          <details key={item.fear} open={index === 0}>
            <summary>
              <i>{item.fear}</i>
            </summary>
            <p>{item.reality}</p>
          </details>
        ))}
      </section>

      <Week
        title="4–6 часов в неделю"
        lead="Живые занятия плюс 20–30 минут тренажёра в день. Этот ритм реально совместить с работой, а HSK 1–2 проходится примерно за полгода."
      />

      <section className={s.who}>
        <div className={s.image}>
          <Image
            src="/studio/photo-vzroslym.webp"
            alt="Женщина в очках и жёлтом свитере улыбается в телефон"
            width={1800}
            height={1013}
            sizes="(max-width: 1000px) 130vw, 1100px"
          />
        </div>
        <div>
          <h2>Кому подходит курс</h2>
          <dl>
            {audience.map((item) => (
              <div key={item.title}>
                <Icon name={item.icon} />
                <div>
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`cs-block ${s.gives}`}>
        <div className={s.givesText}>
          <h2>Что даёт курс китайского для взрослых с нуля</h2>
          <div>
            <p className="cs-lead">
              Лицензированная программа HSK 1–2 ведёт вас от первого тона до простого разговора. Базы
              не нужно&nbsp;— мы начинаем с пиньиня и объясняем китайский через привычную русскую логику.
            </p>
            <p>
              Фонетика, тоны, базовые иероглифы, грамматика и говорение: вы выходите на бытовые
              диалоги и чтение коротких текстов с опорой на пиньинь.
            </p>
          </div>
        </div>
        <h3 className="cs-vh">Что вы уже произносите на первых уровнях</h3>
        <Phrases items={milestones} />
      </section>

      <section className={s.promise}>
        <h2>
          Ищете «китайский за 30 дней»? <span>Это не к нам</span>
        </h2>
        <div className={s.days} aria-hidden="true">
          <div />
          <small>30 дней</small>
          <small>полгода</small>
        </div>
        <p className="cs-lead">
          HSK 1–2&nbsp;— это около полугода регулярных занятий, зато без откатов и брошенных на полпути
          тонов.
        </p>
      </section>

      <PlateSteps
        title="Как устроены занятия"
        lead="От заявки до первого урока обычно проходит 2–3 рабочих дня. Всё онлайн — в браузере, без установки Zoom; отчёты об уроках и тренажёры хранятся в личном кабинете."
        items={steps}
        tone="blue"
      >
        <Hands name="lesson" sizes="(max-width: 760px) 330px, 660px" />
      </PlateSteps>

      <section>
        <div className={`cs-head ${s.fearsHead}`}>
          <h2>
            Мини-группа или индивидуально <span>программа одна, отличается формат и темп</span>
          </h2>
        </div>
        <div className={s.formats}>
          <div>
            <h3>Самостоятельно «{introduction.title}»</h3>
            <b>{introduction.priceLabel}</b>
            <p>
              {introduction.lessonCount} урока по 22–30 минут: тоны на слух, пиньинь, тренажёр Tone
              Mirror и первые диалоги. Первые 3 урока бесплатно.
            </p>
          </div>
          <div>
            <h3>Мини-группа до 5</h3>
            <b>{group.priceLabel}</b>
            <p>
              {group.lessonCount} занятий с преподавателем, живой диалог с одногруппниками. Записи
              уроков, закрытый чат и сопровождение куратора.
            </p>
          </div>
          <div>
            <h3>Индивидуально</h3>
            <b>от {individual.priceLabel}</b>
            <p>
              Модуль на месяц: {individual.lessonCount} занятий один на один по{" "}
              {individual.lessonMinutes} минут. Ваш темп и расписание под рабочий график.
              Автоматического списания нет.
            </p>
          </div>
        </div>
        <div className={s.formatsNote}>
          <p>
            Стоимость закрепляется в договоре до старта курса.{" "}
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
            При наличии права на социальный вычет можно вернуть до 19&nbsp;500&nbsp;₽ за своё
            обучение. Сумма зависит от расходов, уплаченного НДФЛ и законных лимитов; помогаем с
            документами.
          </p>
        </div>
      </section>

      <section>
        <div className="cs-head">
          <h2>Кто будет вас учить</h2>
          <p>
            Куратор подберёт преподавателя под вашу цель и характер&nbsp;— если не сложится, поменяем без
            вопросов.
          </p>
        </div>
        <Team
          people={[
            {
              slug: "anastasia-ponomareva",
              text: "Ведёт старт с нуля и подготовку к HSK 1–2, ставит фонетику и объясняет грамматику через русский язык. Училась в Даляньском университете иностранных языков и Южно-Китайском педагогическом университете.",
            },
            {
              slug: "zhao-li",
              text: "Носитель путунхуа, живёт в Китае. Даёт живую речь, естественные фразы и культурный контекст — то, к чему не привыкнуть по учебнику.",
            },
            {
              slug: "milena-karlova",
              text: "13 лет стажа, автор самоучителей и словарей по китайскому, сертификат HSK 4.",
            },
          ]}
        />
        <div className="cs-actions">
          <Link href="/team" className="cs-btn cs-btn-s">
            Все преподаватели
          </Link>
          <Link href="/methodology" className="cs-link">
            Методика школы
          </Link>
        </div>
      </section>

      <Essay title="Как взрослому выучить китайский с нуля" sign={["步", "bù", "шаг"]} tone="blue">
          <p className="cs-lead">
            Главный барьер для взрослого&nbsp;— не сам язык, а отсутствие системы. Программа HSK 1–2 и
            есть понятный маршрут: сначала фонетика и тоны, затем пиньинь и базовые иероглифы, потом
            грамматика и говорение.
          </p>
          <p>
            Сомневаетесь, с чего начать? Пройдите{" "}
            <Link href="/chinese/hsk-test" className="cs-link">
              бесплатный тест на уровень HSK
            </Link>{" "}
            или запишитесь на пробное занятие&nbsp;— преподаватель оценит фонетику и поможет выбрать
            формат: мини-группу или{" "}
            <Link href="/repetitor-kitayskogo" className="cs-link">
              индивидуальные занятия с репетитором
            </Link>
            .
          </p>
          <details className="cs-more">
            <summary>Про онлайн-формат и сроки</summary>
            <p>
              Каждый шаг опирается на предыдущий&nbsp;— вы не учите «куда-то в темноту», а на каждом
              этапе видите, что уже умеете и сколько осталось до следующего уровня.
            </p>
            <p>
              Онлайн-формат для китайского работает не хуже офлайна, а часто удобнее: занятия идут в
              браузере без Zoom, после урока приходит отчёт, а произношение можно отрабатывать в
              AI-тренажёре в любое время. Не нужно ехать через весь город после работы, можно
              догнать пропущенное занятие группы по записи и заниматься с телефона, планшета или ноутбука.
            </p>
            <p>
              При 4–6 часах занятий в неделю программа HSK 1–2 проходится примерно за полгода&nbsp;— это
              разговорная база: представиться, спросить дорогу, заказать еду, написать простое
              сообщение партнёру или знакомому. Дальше можно продолжить обучение на платформе вплоть
              до HSK 6 или сделать паузу и вернуться позже. Мы намеренно не обещаем «китайский за
              месяц»: устойчивый результат даёт регулярность, а не интенсивный рывок с последующим
              откатом.
            </p>
          </details>
        </Essay>
    </CourseStudio>
  );
}
