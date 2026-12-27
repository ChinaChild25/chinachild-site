/** AI-ассистент: панда в наушниках слушает, как вы говорите. */
export default function Panda() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <path d="M52 404c0-84 62-128 148-128s148 44 148 128z" fill="#1f1f1f" />
      <path d="M124 404c0-56 30-92 76-92s76 36 76 92z" fill="#fff" />
      <circle cx="104" cy="104" r="46" fill="#1f1f1f" />
      <circle cx="296" cy="104" r="46" fill="#1f1f1f" />
      <path d="M58 206C58 94 122 40 200 40s142 54 142 166" fill="none" stroke="var(--tc)" strokeWidth="20" />
      <ellipse cx="200" cy="202" rx="140" ry="122" fill="#fff" />
      <ellipse cx="142" cy="202" rx="33" ry="44" fill="#1f1f1f" transform="rotate(28 142 202)" />
      <ellipse cx="258" cy="202" rx="33" ry="44" fill="#1f1f1f" transform="rotate(-28 258 202)" />
      <circle cx="150" cy="194" r="11" fill="#fff" />
      <circle cx="250" cy="194" r="11" fill="#fff" />
      <path d="M182 236h36c8 0 11 8 5 13l-16 14c-4 4-10 4-14 0l-16-14c-6-5-3-13 5-13z" fill="#1f1f1f" />
      <path
        d="M200 264v8c0 10-8 16-18 16s-17-5-19-12M200 272c0 10 8 16 18 16s17-5 19-12"
        fill="none"
        stroke="#1f1f1f"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M348 240c0 50-36 76-86 78" fill="none" stroke="var(--tc)" strokeWidth="9" strokeLinecap="round" />
      <rect x="34" y="158" width="44" height="96" rx="22" fill="var(--tc)" />
      <rect x="322" y="158" width="44" height="96" rx="22" fill="var(--tc)" />
      <rect x="232" y="304" width="44" height="28" rx="14" fill="var(--s-orange)" />
    </svg>
  );
}
