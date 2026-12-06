export function toISODate(d: Date): string {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function isSameDay(a: Date | null, b: Date): boolean {
  return (
    a !== null &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

const WEEKDAY_NAMES = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

// "Friday", "friday " and "Fri" all give 5; "Every day" gives all seven
export function toWeekdayNumbers(days: string[] | null): number[] {
  if (!days || days.length === 0) return [];
  if (days.some((d) => d.trim().toLowerCase() === "every day")) {
    return [0, 1, 2, 3, 4, 5, 6];
  }
  return days
    .map((d) => d.trim().toLowerCase())
    .filter((name) => name.length >= 3)
    .map((name) =>
      WEEKDAY_NAMES.findIndex((w) => w.startsWith(name.slice(0, 3))),
    )
    .filter((n) => n !== -1);
}
