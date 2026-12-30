import { libraryAlt, libraryImage, topicArt } from "@/lib/library-art";

type Props =
  | { name: "dictionary" | "stairs" | "modern" | "classic" | "tags" }
  | { topic: string }
  | { inline: true };

export default function LibraryArt(props: Props) {
  const inline = "inline" in props;
  const name = inline ? "particles" : "topic" in props ? topicArt(props.topic) : props.name;
  const alt = libraryAlt(name);

  const themes = libraryImage(name) === libraryImage(name, 1080, true) ? [false] : [false, true];
  return (
    <span className={inline ? "library-art library-art-inline" : "library-art"}>
      {themes.map((dark) => (
        // Hidden lazy images are not fetched. The site theme can override prefers-color-scheme.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={String(dark)}
          className={themes.length === 1 ? undefined : dark ? "library-night" : "library-day"}
          src={libraryImage(name, 540, dark)}
          srcSet={`${libraryImage(name, 1080, dark)} 2x`}
          width={540}
          height={270}
          loading="lazy"
          fetchPriority={inline ? "auto" : "high"}
          alt={alt}
        />
      ))}
    </span>
  );
}
