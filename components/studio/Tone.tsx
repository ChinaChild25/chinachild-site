const LEVELS = [8, 19.5, 31, 42.5, 54];
const CONTOURS = [
  "M10 8H90",
  "M10 31C40 30 66 22 90 8",
  "M10 42C22 54 34 55 46 54C62 52 78 34 90 19",
  "M10 8C34 12 66 32 90 54",
] as const;

/** Настоящий контур тона на пяти ступенях высоты: tone 1–4. */
export default function Tone({ tone, play }: { tone: 1 | 2 | 3 | 4; play?: boolean }) {
  return (
    <svg className={play ? "cs-tone cs-tone-go" : "cs-tone"} viewBox="0 0 100 62" aria-hidden="true">
      {LEVELS.map((y) => (
        <path key={y} d={`M0 ${y}H100`} />
      ))}
      <path pathLength={1} d={CONTOURS[tone - 1]} />
    </svg>
  );
}
