// Временная страница: шесть вариантов верха «Курсов» на выбор владельцу. В рабочей сборке её нет.
// Удалить вместе с папкой, когда вариант выбран.
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COURSES } from "@/components/studio/course-list";
import { StudioPage, TrialButton } from "@/components/studio/Studio";
import Stage from "./Stage";
import v from "./variants.module.css";

export const metadata: Metadata = {
  title: "Варианты верха страницы «Курсы»",
  robots: { index: false, follow: false },
};

const LEAD =
  "Подбираем формат под уровень, возраст и темп: мини-группа до 5 человек, индивидуальные занятия или корпоративное обучение. Программа лицензирована департаментом города Москвы.";

function Intro({ light = true }: { light?: boolean }) {
  return (
    <>
      <h2 className={v.title}>Курсы китайского языка: все программы ChinaChild</h2>
      <p className="cs-lead">{LEAD}</p>
      <div className="cs-actions">
        <TrialButton source="prototype" light={light} />
        <Link href="/about" className="cs-link">
          О школе
        </Link>
      </div>
    </>
  );
}

function Variant({ id, name, idea, children }: { id: string; name: string; idea: string; children: ReactNode }) {
  return (
    <section id={id} className={v.variant}>
      <div className={v.label}>
        <b>{name}</b>
        <p>{idea}</p>
      </div>
      {children}
    </section>
  );
}

const mockup = (file: string) => `/studio/mockups/${file}.webp`;

const POSTERS = [
  { src: mockup("laptop-on-lap-lesson"), at: "42% 50%" },
  { src: "/studio/photo-detyam.webp", at: "46% 22%" },
  { src: "/studio/photo-vzroslym.webp", at: "39% 50%" },
  { src: "/studio/photo-podgotovka-hsk.webp", at: "51% 40%" },
  { src: "/studio/photo-biznes-kitajskij.webp", at: "52% 44%" },
] as const;

const NAMES = ["Стол", "Неон", "Один экран", "Афиши", "Мозаика", "Разворот"];

export default function CoursesPrototypes() {
  if (process.env.NODE_ENV === "production") notFound();
  const [online, kids, adults, hsk, business] = COURSES;

  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Курсы", path: "/courses" },
      ]}
    >
      <section className={v.menu}>
        <h1>Шесть вариантов верха «Курсов»</h1>
        <p className="cs-lead">
          Тексты и ссылки везде одни и те же, меняется только подача. Нынешний вариант остаётся на{" "}
          <Link href="/courses" className="cs-link">
            странице «Курсы»
          </Link>
          .
        </p>
        <div className="cs-chips">
          {NAMES.map((name, index) => (
            <a key={name} href={`#v${index + 1}`}>
              {index + 1}. {name}
            </a>
          ))}
        </div>
      </section>

      <Variant id="v1" name="1. Стол" idea="Ваш любимый оранжевый стол: цвет стола продолжается на всю плиту. Курсы крупным списком.">
        <div className={`cs-block cs-on ${v.table}`}>
          <Image src={mockup("phone-on-books-writing")} alt="" width={2000} height={1500} sizes="(max-width: 900px) 100vw, 1000px" />
          <div>
            <Intro />
          </div>
        </div>
        <ul className={v.rows}>
          {COURSES.map((course) => (
            <li key={course.href}>
              <h3>
                <Link href={course.href}>{course.title}</Link>
              </h3>
              <p>{course.body}</p>
              <b lang="zh" aria-hidden="true">
                {course.sign}
              </b>
            </li>
          ))}
        </ul>
      </Variant>

      <Variant id="v2" name="2. Неон" idea="Фиолетово-неоновый телефон во весь экран, под ним курсы одной светящейся полосой.">
        <div className={`cs-block ${v.neon}`}>
          <Image src={mockup("phone-3d-hand-progress")} alt="" width={2000} height={1500} sizes="(max-width: 900px) 140vw, 1100px" />
          <div>
            <Intro />
          </div>
        </div>
        <ul className={v.glow}>
          {COURSES.map((course, index) => (
            <li key={course.href} style={{ "--i": index } as CSSProperties}>
              <b lang="zh" aria-hidden="true">
                {course.sign}
              </b>
              <h3>
                <Link href={course.href}>{course.title}</Link>
              </h3>
              <p>{course.body}</p>
            </li>
          ))}
        </ul>
      </Variant>

      <Variant id="v3" name="3. Один экран" idea="Всё сразу: выбираете, кому нужен китайский, и меняются предмет, цвет и описание. Понажимайте.">
        <div className={v.stage}>
          <div className={v.stageIntro}>
            <Intro light={false} />
          </div>
          <Stage />
        </div>
      </Variant>

      <Variant id="v4" name="4. Афиши" idea="Пять высоких афиш с живыми фото. Наведите мышь: афиша раскрывается и рассказывает о курсе.">
        <div className={v.posterIntro}>
          <Intro light={false} />
        </div>
        <ul className={v.posters}>
          {COURSES.map((course, index) => (
            <li key={course.href}>
              <Image src={POSTERS[index].src} alt="" fill sizes="(max-width: 900px) 100vw, 700px" style={{ objectPosition: POSTERS[index].at }} />
              <div>
                <h3>
                  <Link href={course.href}>{course.title}</Link>
                </h3>
                <p>{course.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Variant>

      <Variant id="v5" name="5. Мозаика" idea="Шапка и курсы собраны в одну мозаику, как на главной. У каждой плитки свой предмет.">
        <div className={v.mosaic}>
          <div className="cs-on">
            <Intro />
          </div>
          {[online, kids, adults, hsk, business].map((course) => (
            <article key={course.href} className="cs-on">
              <h3>
                <Link href={course.href}>{course.title}</Link>
              </h3>
              <p>{course.body}</p>
              {course === online ? (
                <Image src={mockup("cut-foldable-open-vocabulary")} alt="" width={1700} height={1255} sizes="560px" />
              ) : null}
              {course === adults ? (
                <Image src={mockup("cut-phone-woman-writing")} alt="" width={1700} height={1537} sizes="460px" />
              ) : null}
              {course !== online && course !== adults ? (
                <b lang="zh" aria-hidden="true">
                  {course.sign}
                </b>
              ) : null}
            </article>
          ))}
        </div>
      </Variant>

      <Variant id="v6" name="6. Разворот" idea="Слева стоит на месте складной телефон в руках, справа мимо него проезжают курсы. Полистайте.">
        <div className={v.spread}>
          <div className={`cs-block cs-on ${v.spreadLeft}`}>
            <Intro />
            <Image src={mockup("cut-foldable-open-dashboard")} alt="" width={1700} height={1255} sizes="(max-width: 900px) 120vw, 900px" />
          </div>
          <ul>
            {COURSES.map((course) => (
              <li key={course.href} className="cs-on">
                <b lang="zh" aria-hidden="true">
                  {course.sign}
                </b>
                <h3>
                  <Link href={course.href}>{course.title}</Link>
                </h3>
                <p>{course.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Variant>
    </StudioPage>
  );
}
