/** Фон карточки, цвет иероглифов в списке и акцент кнопок на этом фоне. */
const PLATES = [
  ["#cdbeff", "#5b45ea", "#5831ae"],
  ["#cfe3ff", "#1f5bff", "#17479c"],
  ["#ffb9ae", "#ff6338", "#972f1d"],
  ["#d3f56b", "#2b3d28", "#11603c"],
] as const;

export function wordPlate(word: string) {
  return PLATES[(word.codePointAt(0) ?? 0) % PLATES.length];
}
