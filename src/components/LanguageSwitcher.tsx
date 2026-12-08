import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { LANGUAGES, isLanguage, useLang, type Language } from "../i18n";

function LanguageSwitcher() {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!switcherRef.current?.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const switchLanguage = (newLang: Language) => {
    setOpen(false);
    if (newLang === lang) return;

    const parts = pathname.split("/").filter(Boolean);
    if (isLanguage(parts[0])) parts[0] = newLang;
    else parts.unshift(newLang);

    navigate(`/${parts.join("/")}${search}${hash}`);
  };

  return (
    <div ref={switcherRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center cursor-pointer"
      >
        {t("language.short")}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <g opacity="0.6">
            <path
              d="M15.4168 7.2915L10.0002 12.7082L4.5835 7.2915"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="black"
            />
          </g>
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute top-full right-0 z-10 m-0 mt-3 w-32 list-none overflow-hidden rounded-lg bg-white p-0 shadow-lg"
        >
          {LANGUAGES.map((language) => (
            <li key={language} role="option" aria-selected={language === lang}>
              <button
                type="button"
                onClick={() => switchLanguage(language)}
                className={`h-9 w-full cursor-pointer px-4 text-left text-[13px] hover:bg-[#F5F5F5] ${
                  language === lang
                    ? "font-bold text-[#FA8B02]"
                    : "font-normal text-[#333333]"
                }`}
              >
                {t(`language.${language}`)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LanguageSwitcher;
