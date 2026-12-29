// Keep Chinese phrases and short Russian prepositions together. Satori has no text-wrap: balance.
export function socialTitle(title: string) {
  const words = title.trim().split(/\s+/);
  const measure = (line: string) => Array.from(line).reduce((sum, char) =>
    sum + (/\p{Script=Han}/u.test(char) ? 1 : /[ .,:!il]/.test(char) ? 0.28 : 0.59), 0);
  let lines = [title];
  let width = measure(title);
  if (width > 18) {
    for (let i = 1; i < words.length; i++) {
      if (/^(и|или|с|к|в|у|на|по|о|от|за|из|для|до)$/iu.test(words[i - 1]) || words[i] === "—") continue;
      const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
      const widest = Math.max(...pair.map(measure));
      if (widest < width) {
        lines = pair;
        width = widest;
      }
    }
  }
  return { lines, fontSize: Math.min(58, Math.floor(1060 / width)) };
}
