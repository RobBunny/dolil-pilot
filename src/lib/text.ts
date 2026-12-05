export type Lang = "en" | "bn";

export type Copy = {
  en: string;
  bn: string;
};

export function tx(lang: Lang, copy: Copy): string {
  return copy[lang];
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
