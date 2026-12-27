import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import s from "./devices.module.css";

/** Экраны личного кабинета целиком, пропорции дисплея ноутбука. */
const SCREENS = {
  lesson: "Видеоурок китайского языка в личном кабинете ChinaChild",
  schedule: "Расписание уроков в личном кабинете ChinaChild",
  progress: "Успеваемость ученика: говорение, лексика, грамматика, чтение",
  review: "Разбор урока в личном кабинете: уровень речи, лексика, время речи",
  trainer: "Тренажёр иероглифов в личном кабинете ChinaChild",
} as const;

/** Экраны приложения в корпусе телефона. */
const PHONES = {
  cards: "Карточка слова «кофе» в приложении ChinaChild",
  chat: "Переписка с преподавателем в приложении ChinaChild",
  lesson: "Видеоурок с преподавателем на экране телефона",
  progress: "Успеваемость ученика в приложении ChinaChild",
  schedule: "Расписание уроков в приложении ChinaChild",
  words: "Список слов HSK в приложении ChinaChild",
  writing: "Тренировка письма иероглифа 水 в приложении ChinaChild",
} as const;

/** Живые сцены с платформой на экране: файл, пропорции и что держать в кадре при обрезке. */
const SCENES = {
  window: ["mock-okno", 1800, 1013, "46% 50%", "Ученица смотрит расписание уроков ChinaChild на ноутбуке у окна"],
  table: ["mock-stol", 1800, 1200, "68% 40%", "Успеваемость ученика в личном кабинете ChinaChild на ноутбуке"],
  violet: ["mock-violet", 1400, 2101, "50% 46%", "Личный кабинет ChinaChild на ноутбуке: занятия, прогресс и календарь"],
  test: ["mock-test", 1800, 1440, "38% 50%", "Тест HSK 1 с иероглифами на ноутбуке и преподаватель в углу экрана"],
  pocket: ["mock-karman", 1600, 1200, "62% 46%", "Телефон с расписанием уроков ChinaChild в кармане рубашки"],
  lap: ["mock-koleni", 1800, 1350, "30% 40%", "Разбор урока ChinaChild на ноутбуке у ученика на коленях"],
  books: ["mockups/phone-on-books-writing", 2000, 1500, "38% 50%", "Телефон с прописью иероглифа 水 «вода» лежит на учебниках"],
  pair: ["mockups/tablet-two-people-card", 1563, 1563, "50% 62%", "Двое коллег разбирают карточку слова 喜欢 «нравиться» на планшете"],
} as const;

export type SceneName = keyof typeof SCENES;
export type ScreenName = keyof typeof SCREENS;
export type PhoneName = keyof typeof PHONES;

type DeviceProps = { alt?: string; sizes: string; className?: string; style?: CSSProperties; priority?: boolean };

/** Ноутбук с экраном кабинета: корпус один на весь сайт, меняется только экран. */
export function Laptop({
  screen,
  alt,
  sizes,
  className,
  style,
  priority,
  children,
}: DeviceProps & { screen?: ScreenName; /** Свои экраны вместо одного готового. */ children?: ReactNode }) {
  return (
    <div className={className ? `${s.laptop} ${className}` : s.laptop} style={style}>
      <Image src="/studio/laptop.webp" alt="" width={1500} height={1241} sizes={sizes} priority={priority} />
      <div>
        {screen ? <LaptopScreen screen={screen} alt={alt} sizes={sizes} priority={priority} /> : children}
      </div>
    </div>
  );
}

export function LaptopScreen({
  screen,
  alt,
  ...image
}: { screen: ScreenName; alt?: string; sizes: string; priority?: boolean; "data-active"?: boolean; "aria-hidden"?: boolean }) {
  return (
    <Image
      {...image}
      src={`/studio/screen-${screen}.webp`}
      alt={alt ?? SCREENS[screen]}
      width={1400}
      height={909}
    />
  );
}

/** Телефон с экраном приложения. */
export function Phone({ screen, alt, sizes, className, style, priority }: DeviceProps & { screen: PhoneName }) {
  return (
    <Image
      src={`/app/phone-${screen}.webp`}
      alt={alt ?? PHONES[screen]}
      width={600}
      height={1205}
      sizes={sizes}
      priority={priority}
      className={className ? `${s.phone} ${className}` : s.phone}
      style={style}
    />
  );
}

/** Планшет с тренажёром письма. */
export function Tablet({ sizes, className, style }: DeviceProps) {
  return (
    <Image
      src="/studio/tablet.webp"
      alt="Тренировка письма иероглифа 想 на планшете в приложении ChinaChild"
      width={1000}
      height={1309}
      sizes={sizes}
      className={className ? `${s.phone} ${className}` : s.phone}
      style={style}
    />
  );
}

/** Приборы в руках на прозрачном фоне: рука уходит за нижний край плиты. */
const HANDS = {
  lesson: ["cut-phone-hand-lesson", 1700, 2039, "Видеоурок с преподавателем на телефоне в руке ученика"],
  words: ["cut-foldable-open-vocabulary", 1700, 1255, "Словарь первого уровня в приложении ChinaChild на складном телефоне"],
  dashboard: ["cut-foldable-half-dashboard", 1700, 1101, "Личный кабинет ChinaChild на складном телефоне: занятия, домашние задания и средний балл"],
} as const;

export function Hands({ name, alt, sizes, className }: DeviceProps & { name: keyof typeof HANDS }) {
  const [file, width, height, text] = HANDS[name];
  return (
    <Image
      src={`/studio/mockups/${file}.webp`}
      alt={alt ?? text}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
    />
  );
}

/** Снимок с платформой: заполняет место, которое ему дали. */
export function Scene({ name, alt, sizes, className }: DeviceProps & { name: SceneName }) {
  const [file, width, height, position, text] = SCENES[name];
  return (
    <Image
      data-scene
      src={`/studio/${file}.webp`}
      alt={alt ?? text}
      width={width}
      height={height}
      sizes={sizes}
      className={className ? `${s.scene} ${className}` : s.scene}
      style={{ objectPosition: position }}
    />
  );
}
