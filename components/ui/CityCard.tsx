import Image from "next/image";
import Link from "next/link";
import type { CityData } from "@/lib/cities";

/** Открытка города с изгибом в правом нижнем углу. Одна и та же в списке городов и в рекомендациях. */
export default function CityCard({ city, heading: Heading }: { city: CityData; heading: "h2" | "p" }) {
  return (
    <Link
      href={`/cities/${city.slug}`}
      className="group relative isolate block aspect-[748/734] overflow-hidden rounded-[8%] transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.012] focus-visible:-translate-y-1.5 focus-visible:scale-[1.012] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6c5ce7] active:translate-y-0 active:scale-[0.995] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <Image
        src={`/cities/${city.slug}.webp`}
        alt=""
        fill
        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
        className="object-contain"
      />

      <div className="absolute inset-0 z-10 flex flex-col p-[7.5%]">
        <div className="flex items-start justify-between gap-3">
          <Heading className="max-w-[76%] text-[clamp(1.35rem,2vw,1.8rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#171717]">
            {city.name}
          </Heading>
          {city.licensedRegion ? (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-semibold text-[#171717] shadow-sm backdrop-blur-sm">
              Лицензия
            </span>
          ) : null}
        </div>

        <p className="mt-2 max-w-[68%] text-[clamp(0.72rem,1vw,0.86rem)] leading-[1.35] text-[#303030]">
          {city.timezone}
        </p>
        {city.hskCenters.length > 0 ? (
          <span className="sr-only">
            Сдача HSK — {city.hskCenters.map((center) => center.name).join(", ")}.
          </span>
        ) : null}

        <span
          className="absolute bottom-[7.5%] left-[7.5%] inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#171717] text-[#171717] opacity-60 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[17px] w-[17px] transition-transform duration-200 group-hover:rotate-90 group-focus-visible:rotate-90 motion-reduce:transition-none"
          >
            <path d="M4 20 20 4" />
            <path d="M9 4h11v11" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
