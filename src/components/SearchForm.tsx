import { useState } from "react";
import useTours from "../hooks/useTours";
import Calendar from "./common/Calendar";
import { toISODate, toWeekdayNumbers } from "../utils/dates";
import { useTranslation } from "react-i18next";
import { useLang } from "../i18n/useLang";
import { localize, localizeList } from "../utils/localize";
type FieldName = "tour" | "people" | "date";

export interface SearchValues {
  tourId: string | null;
  people: number | null;
  date: string | null;
}

interface SearchFormProps {
  onSearch?: (values: SearchValues) => void;
}

function makePeopleOptions(max: number): string[] {
  return Array.from({ length: max }, (_, i) => String(i + 1));
}

interface OptionListProps {
  options: string[];
  value: string;
  onSelect: (option: string) => void;
}

function OptionList({ options, value, onSelect }: OptionListProps) {
  return (
    <ul className="m-0 max-h-70 list-none overflow-y-auto p-0" role="listbox">
      {options.map((option) => (
        <li key={option} role="option" aria-selected={option === value}>
          <button
            type="button"
            onClick={() => onSelect(option)}
            className={`block w-full cursor-pointer border-0 bg-transparent px-5 py-3 text-left text-[15px] hover:bg-[#fff4e5] ${
              option === value ? "font-semibold text-[#f7900a]" : "text-[#555]"
            }`}
          >
            {option}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const { tours, loading, error } = useTours();
  const { t } = useTranslation();
  const lang = useLang();
  const months = t("calendar.months", { returnObjects: true }) as string[];
  const [openDropdown, setOpenDropdown] = useState<FieldName | null>(null);
  const [tourId, setTourId] = useState<string | null>(null);
  const [people, setPeople] = useState<number | null>(null);
  const [date, setDate] = useState<Date | null>(null);

  const selectedTour = tours.find((tour) => tour.id === tourId) ?? null;
  const tourName = selectedTour ? localize(selectedTour, "name", lang) : "";
  const allowedWeekdays = toWeekdayNumbers(selectedTour?.days ?? null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch?.({
          tourId: selectedTour?.id ?? null,
          people,
          date: date ? toISODate(date) : null,
        });
      }}
      className="mx-auto flex w-full max-w-295 flex-col items-stretch rounded-[14px] bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.25)] lg:flex-row"
    >
      {openDropdown && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setOpenDropdown(null)}
        />
      )}

      <div className="relative min-w-0 flex-1">
        <button
          type="button"
          onClick={() =>
            setOpenDropdown(openDropdown === "tour" ? null : "tour")
          }
          className="flex min-h-16 w-full cursor-pointer flex-col justify-center gap-1 rounded-[10px] border-0 bg-transparent px-4 py-2 lg:px-7 text-left hover:bg-[#fafafa]"
        >
          <span className="flex items-center gap-2 text-[16px] font-semibold text-[#3b3b3b]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
            </svg>
            {t("search.tour")}
          </span>
          <span
            className={`flex items-center gap-4 pl-7 text-[16px] ${
              tourName ? "text-[#f7900a]" : "text-[#9a9a9a]"
            }`}
          >
            <span className="truncate">
              {tourName || t("search.selectTour")}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </button>

        {openDropdown === "tour" && (
          <div className="absolute left-0 top-[calc(100%+6px)] z-30 w-full overflow-hidden rounded-[10px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] lg:w-max lg:min-w-full lg:max-w-90">
            {loading ? (
              <p className="m-0 px-5 py-3 text-[14px] text-[#8a8a8a]">
                {t("search.loading")}
              </p>
            ) : error ? (
              <p className="m-0 px-5 py-3 text-[14px] text-red-600">
                {t("search.loadError")}
              </p>
            ) : (
              <OptionList
                options={tours.map((tour) => localize(tour, "name", lang))}
                value={tourName}
                onSelect={(name) => {
                  const tour = tours.find(
                    (x) => localize(x, "name", lang) === name,
                  );
                  setTourId(tour?.id ?? null);
                  setPeople(null);
                  setDate(null);
                  setOpenDropdown(null);
                }}
              />
            )}
          </div>
        )}
      </div>

      <div className="relative min-w-0 flex-1 border-t border-[#e6e6e6] lg:border-l lg:border-t-0">
        <button
          type="button"
          onClick={() =>
            setOpenDropdown(openDropdown === "people" ? null : "people")
          }
          className="flex min-h-16 w-full cursor-pointer flex-col justify-center gap-1 rounded-[10px] border-0 bg-transparent px-4 py-2 lg:px-7 text-left hover:bg-[#fafafa]"
        >
          <span className="flex items-center gap-2 text-[16px] font-semibold text-[#3b3b3b]">
            <svg
              width="20"
              height="20"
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
            {t("search.people")}
          </span>
          <span
            className={`flex items-center gap-4 pl-7 text-[16px] ${
              people ? "text-[#f7900a]" : "text-[#9a9a9a]"
            }`}
          >
            <span className="truncate">
              {people ? String(people) : t("search.chooseNumber")}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </button>

        {openDropdown === "people" && (
          <div className="absolute left-0 top-[calc(100%+6px)] z-30 min-w-full overflow-hidden rounded-[10px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
            {selectedTour ? (
              <OptionList
                options={makePeopleOptions(selectedTour.max_people)}
                value={people ? String(people) : ""}
                onSelect={(n) => {
                  setPeople(Number(n));
                  setOpenDropdown(null);
                }}
              />
            ) : (
              <p className="m-0 whitespace-nowrap px-5 py-3 text-[14px] text-[#8a8a8a]">
                {t("search.chooseTourFirst")}
              </p>
            )}
          </div>
        )}
      </div>
      <div className="relative min-w-0 flex-1 border-t border-[#e6e6e6] lg:border-l lg:border-t-0">
        <button
          type="button"
          onClick={() =>
            setOpenDropdown(openDropdown === "date" ? null : "date")
          }
          className="flex min-h-16 w-full cursor-pointer flex-col justify-center gap-1 rounded-[10px] border-0 bg-transparent px-4 py-2 lg:px-7 text-left hover:bg-[#fafafa]"
        >
          <span className="flex items-center gap-2 text-[16px] font-semibold text-[#3b3b3b]">
            <svg
              width="20"
              height="20"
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
            {t("search.date")}
          </span>
          <span
            className={`flex items-center gap-4 pl-7 text-[16px] ${
              date ? "text-[#f7900a]" : "text-[#9a9a9a]"
            }`}
          >
            <span className="truncate">
              {date
                ? `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
                : t("search.chooseDate")}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </button>

        {openDropdown === "date" && (
          <div className="absolute left-0 top-[calc(100%+6px)] z-30 w-full overflow-hidden rounded-[10px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] lg:w-auto">
            {selectedTour ? (
              <>
                <Calendar
                  value={date}
                  minDate={today}
                  allowedWeekdays={allowedWeekdays}
                  onSelect={(d) => {
                    setDate(d);
                    setOpenDropdown(null);
                  }}
                />
                <p className="m-0 border-t border-[#e6e6e6] px-4 py-2.5 text-[12px] text-[#8a8a8a]">
                  {t("search.runsOn")}{" "}
                  {localizeList(selectedTour, "days", lang).join(", ")}{" "}
                </p>
              </>
            ) : (
              <p className="m-0 whitespace-nowrap px-5 py-3 text-[14px] text-[#8a8a8a]">
                {t("search.chooseTourFirst")}
              </p>
            )}
          </div>
        )}
      </div>
      <button
        type="submit"
        aria-label={t("search.submit")}
        className="mt-3 grid h-14 w-full flex-none cursor-pointer place-items-center rounded-xl border-0 bg-[#f7900a] text-white hover:brightness-110 lg:ml-3 lg:mt-0 lg:w-14 lg:self-center"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
    </form>
  );
}
