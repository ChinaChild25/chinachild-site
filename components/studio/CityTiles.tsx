import s from "./city.module.css";
import CityCard from "@/components/ui/CityCard";
import { cities } from "@/lib/cities";

/** Города рядом с открытками, как на /cities. На странице города он сам не показывается. */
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
              <CityCard city={city} heading="p" />
            </li>
          ))}
      </ul>
    </section>
  );
}
