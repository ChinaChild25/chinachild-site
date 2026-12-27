import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { Articles } from "@/components/studio/Reading";
import { StudioFinal } from "@/components/studio/Studio";
import { TeacherStory } from "@/components/studio/Teacher";
import type { PatternName } from "@/components/studio/patterns";
import type { ToneName } from "@/components/studio/tones";
import { getAllPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/metadata";
import { resolveTeacherCertificates } from "@/lib/team-certificates";
import { teacherBlockToneClass, teacherToneClass } from "@/lib/teacher-tone";
import {
  createBreadcrumbNode,
  createTeacherNode,
  type JsonLd as JsonLdType,
} from "@/lib/schema";
import { absoluteUrl, SITE_URL } from "@/lib/site-config";
import { teachers, type Teacher } from "@/lib/site-data";

type TeamMemberPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return teachers.map((t) => ({ slug: t.slug }));
}

function teacherName(teacher: Teacher) {
  return teacher.displayName ?? teacher.name;
}

function teacherDescription(teacher: Teacher) {
  return teacher.profileArticle?.join(" ") ?? teacher.bio ?? teacher.credentials;
}

function truncateDescription(value: string, maxLength = 155) {
  if (value.length <= maxLength) return value;
  const trimmed = value.slice(0, maxLength + 1);
  const lastSpace = trimmed.lastIndexOf(" ");
  return `${trimmed.slice(0, lastSpace > 100 ? lastSpace : maxLength).trim()}...`;
}

export async function generateMetadata({
  params,
}: TeamMemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const teacher = teachers.find((t) => t.slug === slug);
  if (!teacher) {
    return buildMetadata({
      title: "Преподаватель не найден | ChinaChild",
      description: "Запрошенный профиль преподавателя не найден.",
      path: `/team/${slug}`,
    });
  }

  const name = teacherName(teacher);
  return buildMetadata({
    title: `${name} — преподаватель ChinaChild | ${teacher.subject ?? teacher.jobTitle ?? teacher.specialization}`,
    description: truncateDescription(teacherDescription(teacher)),
    path: `/team/${teacher.slug}`,
    keywords: [
      name.toLowerCase(),
      "преподаватель китайского",
      "китайский язык онлайн",
      ...(teacher.knowsAbout ?? []).slice(0, 4),
    ],
  });
}

type TeacherLook = {
  tone: ToneName;
  pattern: readonly [name: PatternName, base: string, mark: string];
  form: string;
};

/** Цвета под шапкой: не повторяют тон карточки с портретом. */
const LOOKS: Record<string, TeacherLook> = {
  "anastasia-ponomareva": { tone: "violet", pattern: ["shan", "#ff6338", "#ffd9cf"], form: "#ffe9e3" },
  "anastasia-erina": { tone: "orange", pattern: ["ren", "#1f5bff", "#cfe3ff"], form: "#e3eeff" },
  "zhao-li": { tone: "lime", pattern: ["mi", "#5b45ea", "#cdbeff"], form: "#efeaff" },
  "milena-karlova": { tone: "blue", pattern: ["hui", "#2b3d28", "#d3f56b"], form: "#eef4d9" },
};

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { slug } = await params;
  const teacher = teachers.find((t) => t.slug === slug);
  if (!teacher) notFound();

  const name = teacherName(teacher);
  const url = absoluteUrl(`/team/${teacher.slug}`);
  const profilePageId = `${url}#profile`;
  const article = teacher.profileArticle ?? [teacher.bio ?? teacher.credentials];
  const visibleCertificates = resolveTeacherCertificates(teacher.certificates);
  const posts = await getAllPosts();
  const authoredPosts = posts.filter((post) => post.authorSlug === teacher.slug).slice(0, 6);
  const look = LOOKS[teacher.slug] ?? LOOKS["anastasia-ponomareva"];
  const graph: JsonLdType = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url,
        name: `${name} — преподаватель ChinaChild`,
        description: teacherDescription(teacher),
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: createTeacherNode(teacher, { certificates: visibleCertificates }),
      },
      {
        ...createBreadcrumbNode([
          { name: "Главная", path: "/" },
          { name: "Команда", path: "/team" },
          { name, path: `/team/${teacher.slug}` },
        ]),
        "@id": `${profilePageId}#breadcrumb`,
      },
    ],
  };

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Команда", path: "/team" },
          { name, path: `/team/${teacher.slug}` },
        ]}
      />
      <JsonLd data={graph} id={`team-${teacher.slug}-graph`} />

      <article itemScope itemType="https://schema.org/Person">
        <section className="page-shell-wide py-8 pt-10 md:py-10">
          <div className={`card-block card-block-lg ${teacherBlockToneClass(teacher.slug)}`}>
            <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:items-center">
              <div>
                {/* Квадрат со скруглёнными углами. Фото прозрачное — фон
                    рисует CSS-тон (тот же, что на главной и в «Команде»). */}
                <div
                  className={`relative aspect-square w-full max-w-[240px] overflow-hidden rounded-[20px] ${teacherToneClass(teacher.slug)}`}
                >
                  <Image
                    src={teacher.image}
                    alt={teacher.imageAlt ?? name}
                    title={teacher.imageTitle}
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <span className="tag-pill">Профиль преподавателя</span>
                <h1
                  className="mt-5 text-[2.25rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#262626] sm:text-[3rem]"
                  itemProp="name"
                >
                  {name}
                </h1>
                <p className="mt-4 text-lg leading-[1.45] text-[#4b4b4b]" itemProp="jobTitle">
                  {teacher.jobTitle ?? teacher.specialization}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="tag-pill">{teacher.experience}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="cs cs-under">
          <TeacherStory
            teacher={teacher}
            story={article}
            certificates={visibleCertificates}
            tone={look.tone}
          />
          <Articles title="Статьи преподавателя" posts={authoredPosts} />
        </div>
      </article>

      <div className="cs cs-under">
        <StudioFinal
          title={`Записаться к ${teacher.firstNameDative}`}
          text="Расписание и набор групп уточняет менеджер. Оставьте заявку — подберём формат, уровень и ближайшее окно для пробного занятия."
          pattern={look.pattern}
          background={look.form}
          source={`team-${teacher.slug}-cta`}
          button="Оставить заявку"
        >
          <p className="cs-contacts">
            <Link href="/zayavka">Подробная заявка</Link>
            <Link href="/courses">Все курсы</Link>
          </p>
        </StudioFinal>
      </div>
    </main>
  );
}
