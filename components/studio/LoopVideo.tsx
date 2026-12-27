"use client";

import { useEffect, useRef } from "react";

/** Короткий ролик по кругу: грузится и играет, только пока виден; при «уменьшить движение» остаётся картинка. */
export default function LoopVideo({ name, className }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={`/studio/${name}.mp4`}
      poster={`/studio/${name}.webp`}
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
    />
  );
}
