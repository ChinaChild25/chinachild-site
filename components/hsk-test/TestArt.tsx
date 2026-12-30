"use client";

import { useState } from "react";
import type { TestArtName } from "@/lib/hsk-test/artwork";

type TestArtProps = {
  name: TestArtName;
  /** Empty alt = decorative (default). Pass alt to make it a real image. */
  alt?: string;
  className?: string;
  /** Decorative glyph shown in the placeholder if loading fails. */
  glyph?: string;
  /** Above-the-fold? Load eagerly instead of lazy (avoids an LCP load delay). */
  priority?: boolean;
};

export default function TestArt({ name, alt = "", className, glyph, priority = false }: TestArtProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`hsk-art hsk-art-ph${className ? ` ${className}` : ""}`}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
      >
        <span className="hsk-art-ph-glyph">{glyph ?? "汉"}</span>
        <span className="hsk-art-ph-name">{name}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/hsk-test/${name}.webp`}
      alt={alt}
      className={`hsk-art hsk-art-img${className ? ` ${className}` : ""}`}
      onError={() => setFailed(true)}
      loading={priority ? "eager" : "lazy"}
      draggable={false}
    />
  );
}
