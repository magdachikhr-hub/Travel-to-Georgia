import type { Language } from "../types/language";

export function localize<T, K extends string & keyof T>(
  item: T,
  field: K,
  lang: Language,
): string {
  if (lang === "ka") {
    const ka = (item as Record<string, unknown>)[`${field}_ka`];
    if (typeof ka === "string" && ka.trim() !== "") return ka;
  }

  const base: unknown = item[field];
  return typeof base === "string" ? base : "";
}

export function localizeList<T, K extends string & keyof T>(
  item: T,
  field: K,
  lang: Language,
): string[] {
  if (lang === "ka") {
    const ka = (item as Record<string, unknown>)[`${field}_ka`];
    if (Array.isArray(ka) && ka.length > 0) return ka.map(String);
  }

  const base: unknown = item[field];
  return Array.isArray(base) ? base.map(String) : [];
}
