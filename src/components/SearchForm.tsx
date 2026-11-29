import { useState } from "react";
import { useTours } from "../hooks/useTours";

type FieldName = "tour" | "people" | "date";

export interface SearchValues {
  tourId: string | null;
  people: number | null;
  date: string | null; // "YYYY-MM-DD"
}

interface SearchFormProps {
  onSearch?: (values: SearchValues) => void;
}

function makePeopleOptions(max: number): string[] {
  return Array.from({ length: max }, (_, i) => String(i + 1));
}

const WEEKDAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"];
const WEEKDAY_NAMES = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

function toISODate(d: Date): string {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

function isSameDay(a: Date | null, b: Date): boolean {
  return (
    a !== null &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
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

interface CalendarProps {
  value: Date | null;
  minDate: Date;
  allowedWeekdays: number[];
  onSelect: (date: Date) => void;
}

function Calendar({
  value,
  minDate,
  allowedWeekdays,
  onSelect,
}: CalendarProps) {
  const [viewMonth, setViewMonth] = useState(
    new Date(minDate.getFullYear(), minDate.getMonth(), 1),
  );

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();

  const title = viewMonth.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++)
    cells.push(new Date(year, month, day));

  const isFirstMonth =
    year === minDate.getFullYear() && month === minDate.getMonth();

  return (
    <div className="w-full px-4 pb-3.5 pt-4.5 lg:w-67.5">
      <div className="mb-3.5 flex items-center justify-between">
        <span className="text-sm font-semibold">{title}</span>
        <div className="flex gap-1">
          <button
            type="button"
            disabled={isFirstMonth}
            onClick={() => setViewMonth(new Date(year, month - 1, 1))}
            className="h-7 w-7 cursor-pointer rounded-full border-0 bg-transparent hover:bg-[#fff4e5] disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Previous month"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setViewMonth(new Date(year, month + 1, 1))}
            className="h-7 w-7 cursor-pointer rounded-full border-0 bg-transparent hover:bg-[#fff4e5]"
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 justify-items-center gap-y-1.5">
        {WEEKDAY_LETTERS.map((letter, i) => (
          <span
            key={i}
            className="pb-1 text-[10px] font-semibold text-[#8a8a8a]"
          >
            {letter}
          </span>
        ))}

        {cells.map((cell, i) => {
          if (cell === null) return <span key={i} />;

          const isPast = cell < minDate;
          const isWrongWeekday = !allowedWeekdays.includes(cell.getDay());
          const isSelected = isSameDay(value, cell);

          return (
            <button
              key={i}
              type="button"
              disabled={isPast || isWrongWeekday}
              onClick={() => onSelect(cell)}
              className={`h-7 w-7 cursor-pointer rounded-full border-0 text-[11px] disabled:cursor-not-allowed disabled:text-[#d4d4d4] ${
                isSelected
                  ? "bg-[#f7900a] font-semibold text-white"
                  : "bg-transparent text-[#3b3b3b] enabled:hover:bg-[#fff4e5]"
              }`}
            >
              {cell.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const { tours, loading, error } = useTours();

  const [openDropdown, setOpenDropdown] = useState<FieldName | null>(null);
  const [tourName, setTourName] = useState<string>("");
  const [people, setPeople] = useState<number | null>(null);
  const [date, setDate] = useState<Date | null>(null);

  const selectedTour = tours.find((t) => t.name === tourName) ?? null;
  const allowedWeekdays = selectedTour
    ? selectedTour.days.map((day) => WEEKDAY_NAMES.indexOf(day.toLowerCase()))
    : [];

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
          className="flex min-h-16 w-full cursor-pointer flex-col justify-center gap-1 rounded-[10px] border-0 bg-transparent px-4 py-2 lg:px-7text-left hover:bg-[#fafafa]"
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
            Tour
          </span>
          <span
            className={`flex items-center gap-4 pl-7 text-[16px] ${
              tourName ? "text-[#f7900a]" : "text-[#9a9a9a]"
            }`}
          >
            <span className="truncate">{tourName || "Select Tour"}</span>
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
                Loading tours…
              </p>
            ) : error ? (
              <p className="m-0 px-5 py-3 text-[14px] text-red-600">
                Could not load tours: {error}
              </p>
            ) : (
              <OptionList
                options={tours.map((t) => t.name)}
                value={tourName}
                onSelect={(name) => {
                  setTourName(name);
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
            Number of people
          </span>
          <span
            className={`flex items-center gap-4 pl-7 text-[16px] ${
              people ? "text-[#f7900a]" : "text-[#9a9a9a]"
            }`}
          >
            <span className="truncate">
              {people ? String(people) : "Choose number"}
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
                Choose a tour first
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
            Date
          </span>
          <span
            className={`flex items-center gap-4 pl-7 text-[16px] ${
              date ? "text-[#f7900a]" : "text-[#9a9a9a]"
            }`}
          >
            <span className="truncate">
              {date
                ? date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "Choose Date"}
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
                  Runs on: {selectedTour.days.join(", ")}
                </p>
              </>
            ) : (
              <p className="m-0 whitespace-nowrap px-5 py-3 text-[14px] text-[#8a8a8a]">
                Choose a tour first
              </p>
            )}
          </div>
        )}
      </div>
      <button
        type="submit"
        aria-label="Search tours"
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
