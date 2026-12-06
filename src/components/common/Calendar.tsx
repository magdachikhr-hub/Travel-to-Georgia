import { useState } from "react";
import { isSameDay } from "../../utils/dates";

const WEEKDAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"];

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
  const [viewMonth, setViewMonth] = useState(() => {
    const start = value ?? minDate;
    return new Date(start.getFullYear(), start.getMonth(), 1);
  });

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
  console.log(
    "allowed:",
    allowedWeekdays,
    "| minDate:",
    minDate.toString(),
    "| first cell:",
    cells.find((c) => c)?.toString(),
  );
  return (
    <div className="w-67.5 px-4 pb-3.5 pt-4.5">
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

export default Calendar;
