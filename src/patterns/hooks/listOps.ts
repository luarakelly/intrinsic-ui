/**
 * The list operations behind useSearch, useFilter, useSort and useHookCollection,
 * as plain functions: same input, same output, no React.
 */

export type SortDirection = "asc" | "desc";

/** Reads `item[key]`; a dotted key ("profile.name") reads nested values. */
export function readPath(item: unknown, key: string): unknown {
  return key.split(".").reduce<any>((obj, k) => obj?.[k], item);
}

/** Items where any of `keys` contains `query` (case-insensitive). Arrays match on any entry. */
export function searchItems<T>(items: T[], query: string, keys: readonly string[]): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;

  return items.filter((item) =>
    keys.some((key) => {
      const value = readPath(item, key);
      if (Array.isArray(value)) {
        return value.some((v) => String(v).toLowerCase().includes(q));
      }
      return String(value ?? "").toLowerCase().includes(q);
    }),
  );
}

/**
 * Items whose `key` holds the active values. The value may be a single value or an array.
 * "and": every active value must be present; "or": any of them.
 */
export function filterItems<T>(
  items: T[],
  key: string,
  active: readonly string[],
  mode: "and" | "or" = "and",
): T[] {
  if (active.length === 0) return items;

  return items.filter((item) => {
    const value = readPath(item, key);
    const values: string[] = Array.isArray(value) ? value.map(String) : [String(value)];
    return mode === "and"
      ? active.every((a) => values.includes(a))
      : active.some((a) => values.includes(a));
  });
}

/** Compares two values: dates, date strings, numbers, then strings (case-insensitive). */
export function compareValues(aVal: unknown, bVal: unknown): number {
  if (aVal instanceof Date && bVal instanceof Date) {
    return aVal.getTime() - bVal.getTime();
  }

  // date strings: only when BOTH values parse, otherwise NaN breaks the sort order
  if (
    typeof aVal === "string" &&
    typeof bVal === "string" &&
    !isNaN(Date.parse(aVal)) &&
    !isNaN(Date.parse(bVal))
  ) {
    return Date.parse(aVal) - Date.parse(bVal);
  }

  if (typeof aVal === "number" && typeof bVal === "number") {
    return aVal - bVal;
  }

  return String(aVal ?? "").toLowerCase().localeCompare(String(bVal ?? "").toLowerCase());
}

/** A sorted copy of `items` by `key`. */
export function sortItems<T>(items: T[], key: string, direction: SortDirection = "asc"): T[] {
  const sign = direction === "asc" ? 1 : -1;
  return [...items].sort((a, b) => sign * compareValues(readPath(a, key), readPath(b, key)));
}

/** One page of `items` (pages start at 1), plus the page count. The page is clamped. */
export function pageItems<T>(items: T[], page: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const safePage = Math.min(Math.max(1, page), totalPages);
  return {
    items: items.slice((safePage - 1) * perPage, safePage * perPage),
    page: safePage,
    totalPages,
  };
}
