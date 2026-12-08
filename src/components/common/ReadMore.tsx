import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function ReadMore({ to }: { to: string }) {
  const { t } = useTranslation();

  return (
    <Link
      to={to}
      className=" inline-flex items-center gap-2 text-[13px] font-medium text-[#f7900a] no-underline hover:brightness-110"
    >
      {t("common.readMore")}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}

export default ReadMore;
