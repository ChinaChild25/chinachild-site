import { getAllPosts } from "@/lib/blog";
import { careers } from "@/lib/careers";
import { renderSitemap, type UrlEntry } from "@/lib/sitemap-helpers";
import { absoluteUrl } from "@/lib/site-config";
import { resolveTeacherCertificates } from "@/lib/team-certificates";
import { teachers } from "@/lib/site-data";

export const dynamic = "force-static";

/**
 * Image sitemap — declares the OG image associated with every URL so search
 * engines (Yandex, Google) can show them as preview thumbnails in SERP.
 */
export async function GET() {
  const posts = await getAllPosts();
  const now = new Date().toISOString();

  const homeImg = absoluteUrl("/opengraph-image");
  const pageHeroImages: UrlEntry[] = [
    {
      loc: absoluteUrl("/app"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/app/phone-writing.webp"),
          title: "Тренажёр иероглифов в приложении ChinaChild",
          caption: "Экран тренировки письма: ученик пишет иероглиф 水 по порядку черт.",
        },
        {
          loc: absoluteUrl("/app/phone-cards.webp"),
          title: "Карточки слов HSK в приложении ChinaChild",
          caption: "Карточка слова 咖啡 с пиньинем, переводом и примером.",
        },
      ],
    },
    {
      loc: absoluteUrl("/repetitor-kitayskogo"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/kitajskij-s-nulya-marshrut-obucheniya-optimized.webp"),
          title: "Репетитор китайского языка онлайн — индивидуальный маршрут",
          caption:
            "Иллюстрация индивидуального маршрута обучения китайскому языку с репетитором ChinaChild.",
        },
      ],
    },
    {
      loc: absoluteUrl("/dictionary"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/kitajskij-slovar.webp"),
          title: "Китайский словарь ChinaChild",
          caption:
            "Иллюстрация словаря ChinaChild с HSK-словами, pinyin и карточками терминов.",
        },
      ],
    },
    {
      loc: absoluteUrl("/grammar"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/grammatika-kitajskogo-yazyka.webp"),
          title: "Грамматика китайского языка ChinaChild",
          caption:
            "Иллюстрация справочника по грамматике китайского языка с правилами, схемами и примерами.",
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
            "Иллюстрация прогресса учеников: сертификат, процент результата и учебные цели по китайскому языку.",
        },
      ],
    },
    {
      loc: absoluteUrl("/reviews"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/otzivi.webp"),
          title: "Отзывы учеников ChinaChild",
          caption:
            "Иллюстрация отзывов учеников ChinaChild о курсах китайского языка и результатах обучения.",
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
            "Иллюстрация онлайн-обучения китайскому языку для учеников из разных городов России.",
        },
      ],
    },
    {
      loc: absoluteUrl("/compare/mini-group-vs-individual"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/gruppa-ili-individualno.webp"),
          title: "Мини-группа или индивидуально — сравнение форматов",
          caption:
            "Иллюстрация сравнения мини-группы и индивидуальных занятий китайским языком.",
        },
      ],
    },
    {
      loc: absoluteUrl("/learn/beginners"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/kitajskij-s-nulya-marshrut-obucheniya-optimized.webp"),
          title: "Китайский с нуля — маршрут обучения",
          caption:
            "Иллюстрация маршрута от первых шагов в китайском языке до уверенного учебного результата.",
        },
      ],
    },
    {
      loc: absoluteUrl("/courses/chinese-for-kids"),
      lastmod: now,
      images: [
        {
          loc: absoluteUrl("/heroes/kitajskij-dlya-shkolnikov.webp"),
          title: "Китайский язык для детей от 7 лет",
          caption:
            "Иллюстрация онлайн-курса китайского языка для детей от 7 лет в ChinaChild.",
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
    {
      loc: absoluteUrl("/"),
      lastmod: now,
      images: [{ loc: homeImg, title: "ChinaChild — онлайн-школа китайского языка" }],
    },
    ...pageHeroImages,
    ...careerImageEntries,
    ...[
      "/about",
      "/methodology",
      "/courses",
      "/courses/online-chinese",
      "/courses/hsk-preparation",
      "/courses/chinese-for-adults",
      "/courses/business-chinese",
    ].map((path): UrlEntry => ({
      loc: absoluteUrl(path),
      lastmod: now,
      images: [{ loc: homeImg, title: "ChinaChild — онлайн-школа китайского языка" }],
    })),
    ...posts.map((post): UrlEntry => ({
      loc: absoluteUrl(`/blog/${post.slug}`),
      lastmod: new Date(post.dateModified).toISOString(),
      images: [
        {
          loc: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
          title: post.title,
          caption: post.description,
        },
      ],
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
