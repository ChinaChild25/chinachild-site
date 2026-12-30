import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { teachers } from "@/lib/site-data";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Преподаватель ChinaChild";

export function generateStaticParams() {
  return teachers.map((teacher) => ({ slug: teacher.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function TeacherOgImage({ params }: Params) {
  const { slug } = await params;
  const teacher = teachers.find((item) => item.slug === slug);

  if (!teacher) notFound();
  return renderHeroOg({
    title: teacher.displayName ?? teacher.name,
    section: "Преподаватели",
    background: "#d8d3ff",
    artwork: teacher.image ?? "/heroes/team.webp",
  });
}
