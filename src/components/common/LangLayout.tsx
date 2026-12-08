import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { Language } from "../../i18n";

interface LangLayoutProps {
  lang: Language;
}

function LangLayout({ lang }: LangLayoutProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.resolvedLanguage !== lang) i18n.changeLanguage(lang);
  }, [lang, i18n]);

  return <Outlet />;
}

export default LangLayout;
