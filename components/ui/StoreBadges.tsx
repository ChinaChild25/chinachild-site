import Image from "next/image";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const stores = [
  {
    href: APP_STORE_URL,
    src: "/brand/app-store-wordmark.svg",
    alt: "Загрузить ChinaChild в App Store",
    height: 32,
  },
  {
    href: GOOGLE_PLAY_URL,
    src: "/brand/google-play-logo.svg",
    alt: "Скачать ChinaChild в Google Play",
    height: 26,
  },
];

/** Плашки магазинов. `solid` — плотный тёмный фон для светлых поверхностей. */
export default function StoreBadges({
  solid = false,
  className,
}: {
  solid?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex w-fit max-w-full flex-wrap items-center gap-3", className)}>
      {stores.map((store) => (
        <a
          key={store.href}
          href={store.href}
          className={cn(
            "footer-store-tile focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
            solid
              ? "footer-store-tile--solid focus-visible:outline-[var(--ink)]"
              : "focus-visible:outline-white",
          )}
        >
          <Image src={store.src} alt={store.alt} width={128} height={store.height} unoptimized />
        </a>
      ))}
    </div>
  );
}
