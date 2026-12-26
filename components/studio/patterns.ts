// Узоры из простых иероглифов: 米, 回, 人, 山 и четыре тона.
const PATTERNS = {
  mi: (a: string, b: string) =>
    `<rect width="120" height="120" fill="${a}"/><g stroke="${b}" stroke-width="15"><path d="M60 0V120M0 60H120"/><path d="M18 18 38 38M102 18 82 38M18 102 38 82M102 102 82 82" stroke-linecap="square"/></g>`,
  hui: (a: string, b: string) =>
    `<rect width="120" height="120" fill="${a}"/><rect width="60" height="60" fill="${b}"/><rect x="60" y="60" width="60" height="60" fill="${b}"/><g fill="none" stroke-width="9"><path d="M13 13h34v34H13zM73 73h34v34H73z" stroke="${a}"/><path d="M73 13h34v34H73zM13 73h34v34H13z" stroke="${b}"/></g><path d="M25 25h10v10H25zM85 85h10v10H85z" fill="${a}"/><path d="M85 25h10v10H85zM25 85h10v10H25z" fill="${b}"/>`,
  ren: (a: string, b: string) =>
    `<rect width="120" height="120" fill="${a}"/><path d="M60 0 120 60H92L60 28 28 60H0ZM0 60l60 60H32L0 88ZM120 60 60 120H88l32-32Z" fill="${b}"/>`,
  shan: (a: string, b: string) => {
    const m = "M6 22h12v18h6V8h12v32h6V22h12v30H6Z";
    return `<rect width="120" height="120" fill="${a}"/><path d="M60 0h60v60H60zM0 60h60v60H0z" fill="${b}"/><path d="${m}" fill="${b}"/><path d="${m}" transform="translate(60 60)" fill="${b}"/><path d="${m}" transform="translate(60)" fill="${a}"/><path d="${m}" transform="translate(0 60)" fill="${a}"/>`;
  },
  ton: (a: string, b: string) =>
    `<rect width="120" height="120" fill="${a}"/><g fill="none" stroke="${b}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M14 30H46M74 44 106 16M14 78 30 104 46 74M74 76 106 104"/></g>`,
} as const;

export type PatternName = keyof typeof PATTERNS;

export function patternBackground(name: PatternName, base: string, mark: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 120 120">${PATTERNS[name](base, mark)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
