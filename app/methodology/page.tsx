import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { MistakeBlock, StrokeStory } from "@/components/studio/MethodologyParts";
import { Hanzi, Icon, StudioFinal, StudioPage, TrialButton } from "@/components/studio/Studio";
import Tone from "@/components/studio/Tone";
import s from "@/components/studio/methodology.module.css";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Методика ChinaChild: платформа, AI-тренажёр и носители китайского",
    description:
      "Методика ChinaChild: своя платформа без Zoom, HD-записи уроков, AI-анализ тонов, тренажёр и связка методиста, носителя путунхуа и AI-помощника.",
    path: "/methodology",
    keywords: [
      "методика обучения китайскому",
      "онлайн школа китайского платформа",
      "AI тренажёр китайского",
      "китайский с носителем онлайн",
      "подготовка HSK методика",
      "произношение китайского тоны",
    ],
  });
}

const aiSignals = [
  "какие тоны студент стабильно путает: например 2-й и 3-й в быстрых фразах",
  "какие слова узнал в тесте, но не смог произнести в диалоге",
  "где ломается ритм фразы: слишком длинная пауза, русская интонация, потеря ударения",
  "какие иероглифы похожи визуально и смешиваются при письме",
];

const practice = [
  { icon: "bowl-chop-stick", text: "Диалог в паре: заказать лапшу, уточнить цену, попросить без острого" },
  { icon: "map-location-star-pin", text: "Роль с носителем: такси, ресепшен, знакомство" },
  { icon: "help-chat-1", text: "Спонтанный вопрос преподавателя без подготовки по учебнику" },
  { icon: "circle-clock", text: "Рассказать о семье, работе и планах за 60 секунд" },
] as const;

const methodologyHowTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${absoluteUrl("/methodology")}#how-to`,
  name: "Как работает методика ChinaChild",
  description:
    "Пошаговая система обучения китайскому: диагностика, платформа, урок, AI-анализ, тренажёр, практика с носителем и спиральное повторение.",
  totalTime: "P6M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Определяем цель и стартовый уровень",
      text: "На пробном занятии фиксируем цель: HSK, разговорный китайский, поступление, работа или школьная поддержка.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Даём доступ к личному кабинету",
      text: "Ученик получает видеозвонки, чат, расписание, записи уроков и тренажёр в одном интерфейсе.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Проводим урок с 70% практики",
      text: "Мини-группа до 5 человек даёт каждому время говорить, ошибаться и получать обратную связь.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "AI анализирует запись и транскрипт",
      text: "Система находит слабые тоны, слова и ритм фраз, затем корректирует домашние задания.",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Закрепляем между уроками",
      text: "30 минут в день в тренажёре закрывают провал между занятиями: тоны, иероглифы, диалоги и повторение.",
    },
  ],
  url: absoluteUrl("/methodology"),
  provider: { "@id": `${SITE_URL}/#organization` },
};

export default function MethodologyPage() {
  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Методика", path: "/methodology" },
      ]}
    >
      <JsonLd data={methodologyHowTo} id="methodology-how-to" />

      <section className={s.hero}>
        <h1>Китайский учат не в Zoom, а в системе</h1>
        <p className="cs-lead">
          Своя платформа, AI-анализ уроков, тренажёр между занятиями, русскоязычный методист и
          носитель путунхуа. Каждый день у ученика есть понятный следующий шаг.
        </p>
        <TrialButton source="methodology-hero" course="hsk-preparation" />
        <div className={`cs-block ${s.screens}`}>
          <Image
            className={s.a}
            src="/studio/platform-lesson.webp"
            alt="Видеоурок в личном кабинете ChinaChild"
            width={1700}
            height={967}
            sizes="(max-width: 760px) 90vw, 960px"
            priority
          />
          <Image
            className={s.b}
            src="/studio/platform-write.webp"
            alt="Тренажёр письма: порядок черт иероглифа 很"
            width={1300}
            height={910}
            sizes="(max-width: 760px) 44vw, 370px"
          />
          <Image
            className={s.c}
            src="/studio/platform-summary.webp"
            alt="Резюме прошедшего урока"
            width={1500}
            height={411}
            sizes="(max-width: 760px) 110vw, 600px"
          />
        </div>
      </section>

      <StrokeStory hanzi={<Hanzi name="xue" brush label="Иероглиф 学, учиться" />}>
        <article data-n="3">
          <h2>
            Один логин <span>вместо пяти ссылок</span>
          </h2>
          <p>
            Занятие, расписание, сообщения, домашка, записи и тренажёр живут в одном личном кабинете.
            Меньше трения&nbsp;— больше регулярности.
          </p>
          <details className="cs-more">
            <summary>Что внутри кабинета</summary>
            <ul>
              <li>
                Звонок открывается в браузере: не нужно ставить Zoom, искать ссылку в мессенджере и
                терять урок из-за обновления приложения
              </li>
              <li>
                Вопрос по домашке, фото иероглифа, голосовое с тонами и перенос занятия остаются в
                одном учебном чате с куратором и преподавателем
              </li>
              <li>
                Расписание синхронизируется с Google Calendar и напоминает о занятии заранее, это
                снижает пропуски, особенно у школьников
              </li>
            </ul>
          </details>
          <Image
            className={s.wide}
            src="/studio/platform-schedule.webp"
            alt="Расписание занятий в кабинете"
            width={1500}
            height={405}
            sizes="(max-width: 760px) 90vw, 620px"
          />
        </article>
        <article data-n="5">
          <h2>
            Каждый урок <span>можно пересмотреть</span>
          </h2>
          <p>
            После занятия HD-запись попадает в кабинет: объяснение грамматики, своя ошибка в тоне или
            диалог с носителем перед экзаменом.
          </p>
          <Image
            className={s.wide}
            src="/studio/platform-summary.webp"
            alt="Разбор прошедшего урока в кабинете"
            width={1500}
            height={411}
            sizes="(max-width: 760px) 90vw, 620px"
          />
        </article>
        <article data-n="7">
          <h2>
            30 минут в день <span>между уроками</span>
          </h2>
          <p>
            Большинство учеников тормозит не на уроке, а между уроками: два дня ничего не делал,
            забыл слова, пришёл снова начинать с нуля. Поэтому тренажёр встроен в платформу.
          </p>
          <details className="cs-more">
            <summary>Что в тренажёре</summary>
            <ul>
              <li>
                Тоны через микрофон: видно, где тон пошёл вверх, провалился или стал русским
                ударением
              </li>
              <li>
                Иероглифы от руки: проверяется не только форма, но и порядок черт&nbsp;— неправильная
                моторика потом мешает скорости письма
              </li>
              <li>
                AI-собеседник: ресторан, дорога, знакомство, покупка билета. Говорите вслух, получаете
                ответ и видите, что повторить завтра
              </li>
            </ul>
          </details>
          <Image
            src="/studio/platform-write.webp"
            alt="Тренажёр письма: порядок черт иероглифа 很"
            width={1300}
            height={910}
            sizes="(max-width: 760px) 90vw, 620px"
          />
        </article>
        <article data-n="8">
          <h2>
            Последняя черта: <span>живая речь</span>
          </h2>
          <p>
            На китайском нельзя «насмотреться» и заговорить. Нужно произносить, ошибаться, слышать
            исправление и снова произносить.
          </p>
          <p className={s.strokeNote}>
            <b lang="zh">学</b> xué, учиться
          </p>
        </article>
      </StrokeStory>

      <MistakeBlock>
        <h2>
          AI смотрит на вашу ошибку, <span>а не на средний уровень группы</span>
        </h2>
        <div className={s.phrase} lang="zh">
          请问，<mark>去</mark>火车站怎么走？
        </div>
        <p className={s.ru}>
          Qǐngwèn, qù huǒchēzhàn zěnme zǒu? Подскажите, как пройти на вокзал?
        </p>
        <div className={s.mistake}>
          <div>
            <small>Прозвучало</small>русское «чу»
          </div>
          <div>
            <small>Нужно</small>qù
          </div>
          <div>
            <small>Завтра в тренажёре</small>
            <span lang="zh">出去 · 去年 · 过去</span>
          </div>
        </div>
        <details className="cs-more">
          <summary>Что ещё замечает разбор</summary>
          <ul>
            {aiSignals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
          <p>
            Каждый урок записывается и транскрибируется, на основе разбора меняется домашнее задание.
            А куратор видит подсказку: начать следующий урок с короткой фонетической разминки.
          </p>
        </details>
      </MistakeBlock>

      <section>
        <div className="cs-head cs-center">
          <h2>Методист объясняет, носитель оживляет, AI держит ритм</h2>
        </div>
        <div className={s.roles}>
          <div>
            <div className={`${s.portrait} ${s.orange}`}>
              <Image
                src="/studio/t-ponomareva.webp"
                alt="Анастасия Пономарёва"
                width={900}
                height={900}
                sizes="(max-width: 760px) 92vw, 520px"
              />
            </div>
            <h3>
              <Link href="/team/anastasia-ponomareva">Анастасия Пономарёва</Link>
            </h3>
            <p>
              Русскоязычный методист, выпускница Даляньского университета иностранных языков. Ставит
              фонетику, объясняет грамматику через русский язык и заранее знает, где русскоязычный
              ученик ошибётся.
            </p>
          </div>
          <div>
            <div className={`${s.portrait} ${s.sky}`}>
              <Image
                src="/studio/t-zhao.webp"
                alt="Чжао Ли"
                width={900}
                height={900}
                sizes="(max-width: 760px) 46vw, 420px"
              />
            </div>
            <h3>
              <Link href="/team/zhao-li">Чжао Ли</Link>
            </h3>
            <p>
              Преподаватель-носитель путунхуа из Хэбэя. Даёт живую речь, культурный контекст,
              естественные реакции и разговорную скорость.
            </p>
          </div>
          <div>
            <div className={`${s.portrait} ${s.violet}`}>
              <Tone tone={2} />
            </div>
            <h3>
              <Link href="/blog/ai-trainer-chinese-pronunciation">AI-ассистент</Link>
            </h3>
            <p>
              Не заменяет преподавателя, а держит ритм между уроками: напоминает слабые слова, слушает
              произношение и поднимает нужные задания.
            </p>
          </div>
        </div>
      </section>

      <section className={`cs-block ${s.practice}`}>
        <Image
          src="/careers/online-teacher-video-call.webp"
          alt="Преподаватель ведёт урок по видеосвязи"
          fill
          sizes="(max-width: 760px) 160vw, 1480px"
        />
        <div className={s.practiceText}>
          <div>
            <h2>В мини-группе до 5 человек говорит каждый</h2>
            <p className="cs-lead">
              Это методическое решение, а не формат «подешевле»: 70% урока&nbsp;— практика. В группе на
              30–50 человек ученик слушает вебинар, здесь у каждого есть время говорить.
            </p>
          </div>
          <ul>
            {practice.map((item) => (
              <li key={item.text}>
                <Icon name={item.icon} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="cs-head cs-center">
          <h2>
            Слово возвращается <span>через 7, 30 и 90 дней</span>
          </h2>
          <p>
            Мы не считаем слово выученным после одного теста. AI отслеживает забывание, а
            преподаватель видит статистику перед занятием.
          </p>
        </div>
        <div className={s.spiral}>
          <div>
            <div className={`${s.circle} ${s.seven}`}>7</div>
            <div>
              <h3>Узнать</h3>
              <p>
                Слово ещё свежее, но уже начинает выпадать. AI добавляет его в тренажёр и проверяет
                узнавание на слух.
              </p>
            </div>
          </div>
          <div>
            <div className={`${s.circle} ${s.thirty}`}>30</div>
            <div>
              <h3>Сказать самому</h3>
              <p>
                Нужно не выбрать перевод, а произнести фразу или написать иероглиф. Преподаватель
                видит, где слово осталось пассивным.
              </p>
            </div>
          </div>
          <div>
            <div className={`${s.circle} ${s.ninety}`}>90</div>
            <div>
              <h3>Закрепить перед уровнем</h3>
              <p>
                Старые слова возвращаются в диалог и пробный HSK, чтобы к экзамену не осталось дыр в
                материале первого месяца.
              </p>
            </div>
          </div>
        </div>
      </section>

      <StudioFinal
        title="Посмотрите методику вживую, а не в описании"
        text="На пробном уроке покажем кабинет, проверим произношение, определим стартовый уровень и объясним, какой маршрут быстрее приведёт к вашей цели: разговор, HSK, учёба в Китае или работа."
        pattern={["ton", "#5b45ea", "#cdbeff"]}
        background="#efeaff"
        flip
        source="methodology-cta"
        course="hsk-preparation"
      >
        <p className="cs-contacts">
          <Link href="/results">Результаты учеников</Link>
          <Link href="/blog/online-platform-video-calls-chat">О платформе</Link>
        </p>
      </StudioFinal>
    </StudioPage>
  );
}
