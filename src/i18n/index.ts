import i18next from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next, useTranslation } from "react-i18next";
import ka from "./ka.json";
import en from "./en.json";

export const LANGUAGES = ["en", "ka"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "ka";

export function isLanguage(value: string | undefined): value is Language {
  return LANGUAGES.some((lang) => lang === value);
}

i18next
  .use(I18nextBrowserLanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: [...LANGUAGES],
    fallbackLng: DEFAULT_LANGUAGE,
    load: "languageOnly",
    detection: {
      order: ["path", "localStorage", "navigator"],
      lookupFromPathIndex: 0,
      lookupLocalStorage: "lang",
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
    resources: {
      ka: {
        translation: ka,
      },
      en: {
        translation: en,
      },
    },
  });

function updateHtmlLang() {
  document.documentElement.lang = i18next.resolvedLanguage ?? i18next.language;
}

updateHtmlLang();
i18next.on("languageChanged", updateHtmlLang);

export function useLang(): Language {
  const { i18n } = useTranslation();

  return isLanguage(i18n.resolvedLanguage)
    ? i18n.resolvedLanguage
    : DEFAULT_LANGUAGE;
}

export default i18next;
