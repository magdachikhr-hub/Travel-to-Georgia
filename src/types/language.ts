export const LANGUAGES = ["en", "ka"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "ka";

export function isLanguage(value: string | undefined): value is Language {
  return LANGUAGES.some((lang) => lang === value);
}
