import Image from "next/image";
import Link from "next/link";
import { CITY_LOOKS } from "./city-looks";
import s from "./city.module.css";
import { cities } from "@/lib/cities";

/** Открытка города без полей: видна только сама достопримечательность. */
function CityPicture({ slug }: { slug: string }) {
  const [x, y, width, height] = CITY_LOOKS[slug].crop;
  return (
    <span className={s.image} style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        src={`/cities/${slug}.webp`}
        alt=""
        width={748}
        height={734}
        sizes="(max-width: 760px) 150vw, 700px"
        style={{
          width: `${74800 / width}%`,
          left: `${(-100 * x) / width}%`,
          top: `${(-100 * y) / height}%`,
        }}
      />
    </span>
  );
}

/** Города рядом с открытками. На странице города он сам не показывается. */
export default function CityTiles({ title, except }: { title: string; except?: string }) {
  return (
    <section>
      <div className="cs-head">
        <h2>{title}</h2>
      </div>
      <ul className={`cs-snap ${s.cities}`}>
        {cities
          .filter((city) => city.slug !== except)
          .map((city) => (
            <li key={city.slug}>
              <Link href={`/cities/${city.slug}`}>
                <CityPicture slug={city.slug} />
                {city.name}
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
