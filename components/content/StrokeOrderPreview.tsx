"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type HanziWriter from "hanzi-writer";
import type { CharacterJson } from "hanzi-writer";
import w from "@/components/studio/word.module.css";
import IterationCcwIcon from "@hugeicons/core-free-icons/IterationCcwIcon";
import PlayIcon from "@hugeicons/core-free-icons/PlayIcon";
import SquarePauseIcon from "@hugeicons/core-free-icons/SquarePauseIcon";
import { HugeiconsIcon } from "@hugeicons/react";
import BrushIcon from "@/components/ui/BrushIcon";
import { strokeHanziCellClass } from "@/lib/content/word-hanzi-size";

type StoredStrokeData = {
  hanzi: string;
  strokes: unknown;
  medians: unknown;
};

/** Reject incomplete DB stroke JSON; Hanzi Writer CDN is used as fallback. */
function validateCharacterJson(value: StoredStrokeData): CharacterJson | null {
  if (!Array.isArray(value.strokes) || !Array.isArray(value.medians)) return null;
  if (value.strokes.length === 0 || value.strokes.length !== value.medians.length) return null;
  if (!value.strokes.every((stroke) => typeof stroke === "string" && stroke.length > 0)) {
    return null;
  }
  if (
    !value.medians.every(
      (median) =>
        Array.isArray(median) &&
        median.length > 0 &&
        median.every((point) => Array.isArray(point) && point.length >= 2),
    )
  ) {
    return null;
  }
  return {
    strokes: value.strokes,
    medians: value.medians as number[][][],
  };
}

// Hanzi Writer 3.7 registers document listeners per instance and has no destroy().
// Reuse a single detached SVG for the dictionary, including across word navigation.
function createPlayer(Writer: typeof HanziWriter) {
  const host = document.createElement("span");
  let data: CharacterJson;
  const writer = new Writer(host, {
    width: 256,
    height: 256,
    padding: 0,
    showOutline: true,
    showCharacter: false,
    strokeAnimationSpeed: 1.15,
    delayBetweenStrokes: 90,
    strokeColor: "#1f1f1f",
    outlineColor: "rgba(31,31,31,0.18)",
    charDataLoader: () => data,
  });
  host.querySelector("svg")?.setAttribute("viewBox", "0 0 256 256");
  return {
    host,
    pause: () => writer.pauseAnimation(),
    resume: () => writer.resumeAnimation(),
    async draw(hanzi: string, strokes: CharacterJson) {
      data = strokes;
      await writer.setCharacter(hanzi);
      await writer.animateCharacter();
    },
    stop() {
      host.remove();
      void writer.showCharacter({ duration: 0 });
    },
  };
}

let player: ReturnType<typeof createPlayer> | undefined;

const labels = {
  idle: "Показать порядок черт",
  loading: "Загрузка порядка черт",
  playing: "Приостановить показ",
  paused: "Продолжить показ",
  finished: "Повторить показ",
};

export default function StrokeOrderPreview({
  word,
  characters,
  children,
}: {
  word: string;
  characters: StoredStrokeData[];
  children: ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const run = useRef<symbol | null>(null);
  const cache = useRef(new Map<string, CharacterJson>());
  const [state, setState] = useState<keyof typeof labels>("idle");
  const icon = state === "playing" ? SquarePauseIcon
    : state === "paused" ? PlayIcon
    : state === "finished" ? IterationCcwIcon
    : null;
  const [error, setError] = useState("");

  useEffect(() => {
    const node = heading.current;
    return () => {
      run.current = null;
      if (player && node?.contains(player.host)) player.stop();
    };
  }, []);

  async function toggle() {
    if (state === "playing") {
      void player?.pause();
      setState("paused");
      return;
    }
    if (state === "paused") {
      void player?.resume();
      setState("playing");
      return;
    }
    const attempt = Symbol();
    run.current = attempt;
    setError("");
    setState("loading");
    try {
      const { default: Writer } = await import("hanzi-writer");
      for (const [index, hanzi] of Array.from(word).entries()) {
        const character = characters.find((item) => item.hanzi === hanzi);
        if (!character) continue; // Ellipses in expressions remain visible.
        const data =
          cache.current.get(hanzi) ??
          validateCharacterJson(character) ??
          (await Writer.loadCharacterData(hanzi));
        if (run.current !== attempt) return;
        const cell = heading.current?.children[index];
        if (!cell || !data) throw new Error("Missing stroke data");
        cache.current.set(hanzi, data);
        player ??= createPlayer(Writer);
        cell.appendChild(player.host);
        setState("playing");
        await player.draw(hanzi, data);
        if (run.current !== attempt) return;
        setState("loading");
      }
      setState("finished");
    } catch {
      if (run.current !== attempt) return;
      setState("idle");
      setError("Не удалось показать порядок черт. Попробуйте ещё раз.");
    } finally {
      if (run.current === attempt) {
        player?.host.remove();
        run.current = null;
      }
    }
  }

  return (
    <>
      <h1 className={w.headword} ref={heading} aria-label={word}>
        {Array.from(word, (hanzi, index) => (
          <span key={index} className={strokeHanziCellClass}>{hanzi}</span>
        ))}
      </h1>
      <div className={w.controls}>
        <div className={w.say}>{children}</div>
        {characters.length > 0 && (
          <button
            type="button"
            onClick={toggle}
            className="audio-wave-button"
            aria-label={labels[state]}
            aria-busy={state === "loading"}
            disabled={state === "loading"}
          >
            {icon ? <HugeiconsIcon icon={icon} size={28} aria-hidden="true" /> : <BrushIcon />}
          </button>
        )}
      </div>
      {error && <p role="status" className={w.error}>{error}</p>}
    </>
  );
}
