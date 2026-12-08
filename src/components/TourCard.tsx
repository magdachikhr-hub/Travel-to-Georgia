import { useTranslation } from "react-i18next";
import type { Tour } from "../types/tours";
import ReadMore from "./common/ReadMore";
import LocalizedLink from "./common/LocalizedLink";
import { useLang } from "../i18n/useLang";
import { localize } from "../utils/localize";

interface TourCardProps {
  tour: Tour;
  to?: string;
  showReadMore?: boolean;
}

function TourCard({ tour, to, showReadMore = false }: TourCardProps) {
  const { t } = useTranslation();
  const lang = useLang();
  const [beforePrice, afterPrice] = t("tourCard.fromPrice").split("{price}");

  const name = localize(tour, "name", lang);
  const description = localize(tour, "description", lang);

  const dayName = (day: string, short = false) =>
    t(`days.${short ? "short." : ""}${day.trim().toLowerCase()}`, {
      defaultValue: short ? day.slice(0, 3) : day,
    });

  const formatDays = (days: string[]): string => {
    if (days.length === 0) return t("tourCard.toBeDecided");
    if (days.length === 7) return t("tourCard.everyDay");
    if (days.length === 1) {
      return days[0].trim().toLowerCase() === "every day"
        ? t("tourCard.everyDay")
        : dayName(days[0]);
    }
    return days.map((d) => dayName(d, true)).join(", ");
  };

  return (
    <div className={`w-67.5 ${to ? "" : "h-127.5"}`}>
      {tour.image_url ? (
        <img
          src={tour.image_url}
          alt={name}
          className="h-81.25 w-67.5 rounded-2xl object-cover"
        />
      ) : (
        <div className="h-81.25 w-65 rounded-2xl bg-[#e6e6e6]" />
      )}

      <h3 className="mt-3 line-clamp-2 h-12 text-[18px] font-bold leading-6 text-[#3b3b3b]">
        {to ? (
          <LocalizedLink
            to={to}
            className="text-inherit no-underline hover:text-[#f7900a]"
          >
            {name}
          </LocalizedLink>
        ) : (
          name
        )}
      </h3>

      <p className="mt-2 flex h-7 items-baseline text-[14px] text-[#3b3b3b]">
        <span className="whitespace-pre">{beforePrice}</span>
        <span className="text-[20px] font-bold text-[#f7900a]">
          {tour.price} {tour.currency}
        </span>
        <span className="whitespace-pre">{afterPrice}</span>
      </p>
      <div className="mt-2 flex h-4 items-center justify-between gap-2 text-[11px] font-semibold uppercase text-[#f7900a]">
        <span className="flex min-w-0 items-center gap-1">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M3 9h18M8 2v4M16 2v4" />
          </svg>
          <span className="truncate">{formatDays(tour.days)}</span>
        </span>

        <span className="flex flex-none items-center gap-1">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
            <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.4c2.2.6 3.5 2.6 3.5 5.6" />
          </svg>
          {t("tourCard.upTo", { count: tour.max_people })}
        </span>
      </div>

      <p className="mt-2 line-clamp-3 h-13.5 text-[14px] leading-4.5 text-[#555]">
        {description}
      </p>

      {to && showReadMore && <ReadMore to={to} />}
    </div>
  );
}

export default TourCard;
