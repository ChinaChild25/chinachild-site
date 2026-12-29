"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Pause } from "lucide-react";
import AudioWave01Icon from "@/components/ui/AudioWave01Icon";

type AudioState = "idle" | "loading" | "playing" | "error";

export type LazyAudioRequest =
  | { ownerType: "term" | "example"; ownerId: string }
  | { ownerType: "grammar_example"; ownerId: string; index: number };

// Site-native audio button. A persisted Supabase URL is always the fast path.
// If it does not exist yet, the first explicit click asks the platform for the
// canonical owner ID; that endpoint stores the result before returning its URL.
//
// All buttons subscribe to a tiny window-scoped event bus so that starting
// one clip stops any other playing clip. Keeps the page calm.

const STOP_EVENT = "chinachild:audio:stop";

function emitStop(id: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(STOP_EVENT, { detail: { id } }));
}

export default function AudioButton({
  src,
  lazyRequest,
  ariaLabel,
  className,
}: {
  src?: string | null;
  lazyRequest?: LazyAudioRequest;
  ariaLabel: string;
  className?: string;
}) {
  const [state, setState] = useState<AudioState>("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resolvedSrcRef = useRef<string | null>(null);
  // Changes when this clip is started or stopped: a slow address must not start a clip already left behind.
  const attemptRef = useRef(0);
  const idRef = useRef<string>(`audio-${Math.random().toString(36).slice(2)}`);

  // Stop this button if another button starts.
  useEffect(() => {
    function handle(event: Event) {
      const detail = (event as CustomEvent<{ id: string }>).detail;
      if (detail?.id === idRef.current) return;
      attemptRef.current += 1;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setState((current) => (current === "playing" || current === "loading" ? "idle" : current));
    }
    window.addEventListener(STOP_EVENT, handle);
    return () => {
      window.removeEventListener(STOP_EVENT, handle);
      attemptRef.current += 1;
      audioRef.current?.pause();
    };
  }, []);

  async function resolveSrc(): Promise<string | null> {
    if (src?.trim()) return src.trim();
    if (resolvedSrcRef.current) return resolvedSrcRef.current;
    if (!lazyRequest) return null;

    const base = (process.env.NEXT_PUBLIC_APP_URL || "https://my.chinachild.ru").replace(/\/$/u, "");
    const response = await fetch(`${base}/api/public/learning-audio`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lazyRequest),
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as { url?: unknown };
    if (typeof payload.url !== "string" || !payload.url.trim()) return null;
    resolvedSrcRef.current = payload.url.trim();
    return resolvedSrcRef.current;
  }

  async function toggle() {
    const audio = audioRef.current;

    if (audio && !audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      setState("idle");
      return;
    }

    emitStop(idRef.current);
    const attempt = ++attemptRef.current;
    try {
      setState("loading");
      const resolvedSrc = await resolveSrc();
      if (attempt !== attemptRef.current) return;
      if (!resolvedSrc) {
        setState("error");
        return;
      }
      const el = audio ?? new Audio(resolvedSrc);
      audioRef.current = el;
      el.onended = () => setState("idle");
      el.onerror = () => setState("error");
      el.onpause = () => setState((current) => (current === "playing" ? "idle" : current));
      el.onplaying = () => setState("playing");
      await el.play();
    } catch {
      if (attempt === attemptRef.current) setState("error");
    }
  }

  const label = state === "error" ? "Озвучка недоступна" : state === "playing" ? "Остановить озвучку" : ariaLabel;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-busy={state === "loading"}
      data-state={state}
      disabled={!src && !lazyRequest}
      className={`audio-wave-button ${className ?? ""}`}
    >
      {state === "loading" ? (
        <Loader2 size={24} className="motion-safe:animate-spin" aria-hidden />
      ) : state === "playing" ? (
        <Pause size={24} aria-hidden />
      ) : (
        <AudioWave01Icon />
      )}
    </button>
  );
}
