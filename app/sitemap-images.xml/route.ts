import { levelArtwork } from "@/lib/hsk-test/artwork";
import { hskTestLevels } from "@/lib/hsk-test/levels";
import { cities } from "@/lib/cities";
import { getPublicGrammarSections, getPublicGrammarTags } from "@/lib/content/grammar";
import { getPublicHskVersions, isIndexableHskDeck } from "@/lib/content/dictionary";
import { hskVersionSlug } from "@/lib/content/labels";
import { levelImage, libraryImage, topicArt } from "@/lib/library-art";
import { coverImages } from "@/lib/blog-art";
import { getAllPosts } from "@/lib/blog";
import { careers } from "@/lib/careers";
import { renderSitemap, type UrlEntry } from "@/lib/sitemap-helpers";
import { absoluteUrl } from "@/lib/site-config";
import { resolveTeacherCertificates } from "@/lib/team-certificates";
import { teachers } from "@/lib/site-data";

export const dynamic = "force-static";

// Use original artwork from the page, without theme or resolution duplicates.
export async function GET() {
  const [posts, groups, sections, versions] = await Promise.all([
    getAllPosts(), getPublicGrammarTags(), getPublicGrammarSections(), getPublicHskVersions(),
  ]);
  const now = new Date().toISOString();
  const entry = (path: string, ...images: string[]): UrlEntry => ({
    loc: absoluteUrl(path),
    images: images.map(src => ({ loc: absoluteUrl(src) })),
  });
  const pageHeroImages: UrlEntry[] = [
    entry("/grammar", "/heroes/library/grammar.webp", libraryImage("particles")),
    entry("/grammar/tags", libraryImage("tags")),
    ...groups.flatMap(group => group.tags.map(tag =>
      entry(`/grammar/tags/${tag.slug}`, libraryImage(topicArt(tag.slug))))),
    ...sections.map(section =>
      entry(`/grammar/sections/${section.slug}`, libraryImage(topicArt(section.slug)))),
    entry("/dictionary", libraryImage("dictionary")),
    entry("/dictionary/hsk", libraryImage("stairs")),
    ...versions.flatMap(version => {
      const slug = hskVersionSlug(version.id);
      const path = `/dictionary/hsk/${slug}`;
      return [
        entry(path, libraryImage(version.id === "3.0" ? "modern" : "classic")),
        ...version.decks.filter(isIndexableHskDeck).flatMap(deck => {
          const image = levelImage(slug, deck.hskLevel);
          return image ? [entry(`${path}/${deck.hskLevel}`, image)] : [];
        }),
      ];
    }),
    entry("/glossary", "/heroes/glossary.webp"),
    entry("/price", "/heroes/price.webp", "/calculators/nalogovyy-vychet.webp"),
    entry("/team", "/heroes/team.webp"),
    entry("/reviews", "/heroes/otzyvy-uchenikov.webp"),
    ...hskTestLevels.map(({ level, slug }) => entry(
      `/chinese/hsk-test/${slug}`, levelArtwork[level].src, `/hsk-test/hsk-ladder-${level}.webp`,
    )),
    ...cities.map(city => entry(`/cities/${city.slug}`, `/studio/city-${city.slug}-3d.webp`)),
    entry("/repetitor-kitayskogo", "/studio/repetitor-tetradi.webp"),
    entry("/methodology", "/studio/mockups/phone-on-books-writing.webp"),
    entry("/free-trial", "/studio/teacher-hello.jpg", "/studio/photo-probnyj-urok.webp"),
    entry("/courses", "/studio/mockups/laptop-on-lap-lesson.webp"),
    entry("/courses/online-chinese", "/studio/urok-doma.webp"),
    entry("/courses/chinese-for-kids", "/studio/detyam-podrostok.webp"),
    entry("/courses/chinese-for-adults", "/studio/vzroslym-boroda.webp"),
    entry("/courses/hsk-preparation", "/studio/photo-podgotovka-hsk.webp"),
    entry("/courses/business-chinese", "/studio/photo-biznes-kitajskij.webp"),
    entry("/about", "/studio/mock-karman.webp"),
    {
      loc: absoluteUrl("/app"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/studio/app-writing.webp"),
          title: "Тренажёр иероглифов в приложении ChinaChild",
          caption: "Экран тренировки письма: ученик пишет иероглиф 水 по порядку черт.",
        },
        {
          loc: absoluteUrl("/studio/app-cards.webp"),
          title: "Карточки слов HSK в приложении ChinaChild",
          caption: "Карточка слова 咖啡 с пиньинем, переводом и примером.",
        },
      ],
    },
    {
      loc: absoluteUrl("/results"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/rezultaty-uchenikov-chinachild-optimized.webp"),
          title: "Результаты учеников ChinaChild",
          caption:
            "Чемодан с символами достижений учеников — сердцем, знаком процента и академической шапочкой.",
        },
      ],
    },
    {
      loc: absoluteUrl("/cities"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/kursy-kitajskogo-v-gorodah-rossii.webp"),
          title: "Курсы китайского языка в городах России",
          caption:
            "Открытка с собором Василия Блаженного, указателем направлений и глобусом.",
        },
      ],
    },
  ];

  const careerImageEntries: UrlEntry[] = [
    {
      loc: absoluteUrl("/careers"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/careers/chinachild-online-teacher-hero-poster.webp"),
          title: "Работа в онлайн-школе китайского языка ChinaChild",
          caption: "Команда ChinaChild развивает онлайн-платформу для изучения китайского языка.",
        },
        {
          loc: absoluteUrl("/careers/online-teacher-video-call.webp"),
          title: "Работа преподавателем китайского языка онлайн",
          caption: "Преподаватель проводит дистанционное занятие по китайскому языку.",
        },
        {
          loc: absoluteUrl("/careers/chinachild-online-platform-workspace.webp"),
          title: "Онлайн-платформа для преподавателей ChinaChild",
          caption: "Рабочее место преподавателя с личным кабинетом ChinaChild на ноутбуке.",
        },
        {
          loc: absoluteUrl("/careers/story-methodology.webp"),
          title: "Методическая работа в онлайн-школе китайского языка",
          caption: "Методист работает над программой и материалами для изучения китайского языка.",
        },
        {
          loc: absoluteUrl("/careers/flexible-home.webp"),
          title: "Удалённая работа в ChinaChild",
          caption: "Специалист ChinaChild работает удалённо из домашнего кабинета.",
        },
      ],
    },
    ...careers.map((career): UrlEntry => ({
      loc: absoluteUrl("/careers/" + career.slug),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl(career.image),
          title: career.title + " — вакансия в ChinaChild",
          caption: career.summary,
        },
      ],
    })),
  ];

  const entries: UrlEntry[] = [
    entry("/",
      "/hero/orbit/female%20student%20with%20glasses.webp",
      "/hero/orbit/asian%20male%20student%20portrait.webp",
      "/home-redesign/podgotovka-hsk-papki-dokumenty.webp",
      "/home-redesign/keshbek-za-obuchenie-kitayskomu-5-10.webp",
      "/home-redesign/mini-gruppy-do-5-chelovek-3d.webp",
      "/home-redesign/korporativnyy-kitajskiy-papka-dokumenty.webp",
    ),
    ...pageHeroImages,
    ...careerImageEntries,
    ...posts.map((post): UrlEntry => ({
      loc: absoluteUrl(`/blog/${post.slug}`),
      lastmod: new Date(post.dateModified).toISOString(),
      images: coverImages(post.slug).map(({ path }) => ({ loc: absoluteUrl(path) })),
    })),
    // Реальные фото преподавателей — отдельный канал в Yandex.Картинки /
    // Google Images. Подпись и caption строятся из imageAlt / specialization.
    ...teachers
      .filter((t): t is typeof t & { image: string } => Boolean(t.image))
      .map((t): UrlEntry => {
        const portrait = {
          loc: absoluteUrl(t.image),
          title: t.imageAlt ?? `${t.name} — преподаватель китайского языка, ChinaChild`,
          caption: t.specialization,
        };
        const certificateImages = resolveTeacherCertificates(t.certificates).map((cert) => ({
          loc: absoluteUrl(cert.src),
          title: cert.alt,
          caption: cert.caption ?? cert.name,
        }));
        return {
          loc: absoluteUrl(`/team/${t.slug}`),
          lastmod: now,
          images: [portrait, ...certificateImages],
        };
      }),
    // Сканы образовательной лицензии — отдельный канал в Yandex.Картинки
    // и Google Images. На образовательной лицензии Google «вешает»
    // E-E-A-T-сигналы для всей подсайта.
    {
      loc: absoluteUrl("/license"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/license/license-scan.webp"),
          title: "Образовательная лицензия ChinaChild — основная страница",
          caption:
            "Уведомление о предоставлении лицензии на образовательную деятельность, выданное Департаментом образования и науки города Москвы",
        },
        {
          loc: absoluteUrl("/license/license-app-1.webp"),
          title: "Приложение к образовательной лицензии ChinaChild",
          caption:
            "Приложение к лицензии с печатью Департамента образования и науки города Москвы",
        },
      ],
    },
  ];

  return new Response(renderSitemap(entries, true), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
    },
  });
}
