import { useCallback, useMemo, useState } from "react";

import {
  filterItems,
  pageItems,
  readPath,
  searchItems,
  sortItems,
  type SortDirection,
} from "./listOps";

/* ─── Steps ──────────────────────────────────────────── */

export type SearchStep = { kind: "search"; keys: readonly string[] };
export type FilterStep = { kind: "filter"; key: string; mode: "and" | "or"; multiple: boolean };
export type SortStep = { kind: "sort"; key: string; direction: SortDirection };
export type PaginateStep = { kind: "paginate"; perPage: number };
export type CollectionStep = SearchStep | FilterStep | SortStep | PaginateStep;

/**
 * Step builders for useHookCollection. Steps run in the order you list them,
 * each on the result of the one before.
 */
export const step = {
  /** Keeps items where any of `keys` contains the query. Dotted keys read nested values. */
  search: (options: { keys: readonly string[] }): SearchStep => ({ kind: "search", keys: options.keys }),

  /**
   * Keeps items whose `key` holds the active values.
   * `multiple: false` allows one active value at a time (toggling another replaces it).
   * `mode`: "and" (default) needs every active value, "or" any of them.
   */
  filter: (options: { key: string; mode?: "and" | "or"; multiple?: boolean }): FilterStep => ({
    kind: "filter",
    key: options.key,
    mode: options.mode ?? "and",
    multiple: options.multiple ?? true,
  }),

  /** Sorts by `key` (dates, numbers, then text). */
  sort: (options: { key: string; direction?: SortDirection }): SortStep => ({
    kind: "sort",
    key: options.key,
    direction: options.direction ?? "asc",
  }),

  /** Splits the result into pages. Usually the last step. */
  paginate: (options: { perPage?: number } = {}): PaginateStep => ({
    kind: "paginate",
    perPage: options.perPage ?? 10,
  }),
};

/* ─── What each step gives back ──────────────────────── */

export type SearchApi<T> = {
  query: string;
  setQuery: (query: string) => void;
  clear: () => void;
  hasQuery: boolean;
  /** The items after this step. */
  results: T[];
};

export type FilterApi<T> = {
  active: string[];
  toggle: (value: string) => void;
  set: (values: string[]) => void;
  clear: () => void;
  isActive: (value: string) => boolean;
  hasActive: boolean;
  /** Every value found under `key` in the whole list, sorted: handy for filter chips. */
  options: string[];
  results: T[];
};

export type SortApi<T> = {
  key: string;
  direction: SortDirection;
  /** Sorts by `key`; the same key again flips the direction. */
  sortBy: (key: string) => void;
  toggleDirection: () => void;
  set: (key: string, direction: SortDirection) => void;
  results: T[];
};

export type PaginateApi<T> = {
  page: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
  goTo: (page: number) => void;
  goNext: () => void;
  goPrevious: () => void;
  /** The items on the current page. */
  results: T[];
};

type StepApi<S, T> = S extends SearchStep
  ? SearchApi<T>
  : S extends FilterStep
    ? FilterApi<T>
    : S extends SortStep
      ? SortApi<T>
      : S extends PaginateStep
        ? PaginateApi<T>
        : never;

const RESERVED = ["results", "count", "reset", "isFiltered"] as const;
type Reserved = (typeof RESERVED)[number];

export type HookCollection<T, S extends Record<string, CollectionStep>> = {
  [K in keyof S]: StepApi<S[K], T>;
} & {
  /** The items after every step (the current page, if there is a paginate step). */
  results: T[];
  /** How many items match, before pagination. */
  count: number;
  /** Clears every search and filter, restores the sort and goes back to page 1. */
  reset: () => void;
  /** True while a search query or a filter is active. */
  isFiltered: boolean;
};

/* ─── The hook ───────────────────────────────────────── */

type StepState =
  | { query: string }
  | { active: string[] }
  | { key: string; direction: SortDirection }
  | { page: number };

function initialState(s: CollectionStep): StepState {
  switch (s.kind) {
    case "search":
      return { query: "" };
    case "filter":
      return { active: [] };
    case "sort":
      return { key: s.key, direction: s.direction };
    case "paginate":
      return { page: 1 };
  }
}

/**
 * Chains the list hooks (search, filter, sort, paginate) on one list.
 * Each step works on the previous step's result, and any change to a step
 * sends the pagination after it back to page 1.
 *
 * @example
 * const list = useHookCollection(posts, {
 *   search: step.search({ keys: ["title", "tags"] }),
 *   tags:   step.filter({ key: "tags" }),
 *   status: step.filter({ key: "status", multiple: false }),
 *   page:   step.paginate({ perPage: 4 }),
 * });
 *
 * list.search.setQuery("react");
 * list.tags.toggle("astro");
 * list.results;        // the current page
 * list.count;          // matches before pagination
 * list.page.goNext();
 * list.reset();
 */
export function useHookCollection<T, S extends Record<string, CollectionStep>>(
  items: T[],
  steps: S & { [K in Reserved]?: never },
): HookCollection<T, S> {
  const names = Object.keys(steps);
  for (const name of names) {
    if ((RESERVED as readonly string[]).includes(name)) {
      throw new Error(`useHookCollection: "${name}" is reserved, give that step another name.`);
    }
  }

  const [state, setState] = useState<Record<string, StepState>>(() =>
    Object.fromEntries(names.map((name) => [name, initialState(steps[name])])),
  );

  // Steps are usually written inline, so compare them by value.
  const signature = JSON.stringify(steps);

  /** Updates one step and sends every paginate step after it back to page 1. */
  const update = useCallback(
    (name: string, next: (prev: StepState) => StepState) => {
      const list: Record<string, CollectionStep> = JSON.parse(signature);
      const order = Object.keys(list);
      setState((prev) => {
        const current = prev[name] ?? initialState(list[name]);
        const result: Record<string, StepState> = { ...prev, [name]: next(current) };
        for (const later of order.slice(order.indexOf(name) + 1)) {
          if (list[later].kind === "paginate") result[later] = { page: 1 };
        }
        return result;
      });
    },
    [signature],
  );

  const reset = useCallback(() => {
    const list: Record<string, CollectionStep> = JSON.parse(signature);
    setState(Object.fromEntries(Object.entries(list).map(([name, s]) => [name, initialState(s)])));
  }, [signature]);

  return useMemo(() => {
    const list: Record<string, CollectionStep> = JSON.parse(signature);
    const api: Record<string, unknown> = {};
    let current = items;
    let count = items.length;
    let isFiltered = false;

    for (const [name, s] of Object.entries(list)) {
      const st = state[name] ?? initialState(s);

      if (s.kind === "search") {
        const { query } = st as { query: string };
        current = searchItems(current, query, s.keys);
        isFiltered ||= query.trim().length > 0;
        api[name] = {
          query,
          setQuery: (q: string) => update(name, () => ({ query: q })),
          clear: () => update(name, () => ({ query: "" })),
          hasQuery: query.trim().length > 0,
          results: current,
        } satisfies SearchApi<T>;
      } else if (s.kind === "filter") {
        const { active } = st as { active: string[] };
        // from the whole list, so chips don't vanish while a search narrows it
        const options = collectValues(items, s.key);
        current = filterItems(current, s.key, active, s.mode);
        isFiltered ||= active.length > 0;
        api[name] = {
          active,
          toggle: (value: string) =>
            update(name, (prev) => {
              const was = (prev as { active: string[] }).active;
              if (was.includes(value)) return { active: was.filter((v) => v !== value) };
              return { active: s.multiple ? [...was, value] : [value] };
            }),
          set: (values: string[]) => update(name, () => ({ active: s.multiple ? values : values.slice(0, 1) })),
          clear: () => update(name, () => ({ active: [] })),
          isActive: (value: string) => active.includes(value),
          hasActive: active.length > 0,
          options,
          results: current,
        } satisfies FilterApi<T>;
      } else if (s.kind === "sort") {
        const { key, direction } = st as { key: string; direction: SortDirection };
        current = sortItems(current, key, direction);
        api[name] = {
          key,
          direction,
          sortBy: (k: string) =>
            update(name, (prev) => {
              const p = prev as { key: string; direction: SortDirection };
              return p.key === k
                ? { key: k, direction: p.direction === "asc" ? "desc" : "asc" }
                : { key: k, direction: s.direction };
            }),
          toggleDirection: () =>
            update(name, (prev) => {
              const p = prev as { key: string; direction: SortDirection };
              return { key: p.key, direction: p.direction === "asc" ? "desc" : "asc" };
            }),
          set: (k: string, d: SortDirection) => update(name, () => ({ key: k, direction: d })),
          results: current,
        } satisfies SortApi<T>;
      } else {
        const requested = (st as { page: number }).page;
        count = current.length;
        const { items: pageList, page, totalPages } = pageItems(current, requested, s.perPage);
        current = pageList;
        const goTo = (n: number) =>
          update(name, () => ({ page: Math.min(Math.max(1, n), totalPages) }));
        api[name] = {
          page,
          totalPages,
          hasPrevious: page > 1,
          hasNext: page < totalPages,
          goTo,
          goNext: () => goTo(page + 1),
          goPrevious: () => goTo(page - 1),
          results: current,
        } satisfies PaginateApi<T>;
      }

      if (s.kind !== "paginate") count = current.length;
    }

    return { ...api, results: current, count, reset, isFiltered } as HookCollection<T, S>;
  }, [items, state, signature, update, reset]);
}

/** The distinct values under `key` (arrays are flattened), sorted. */
function collectValues(items: unknown[], key: string): string[] {
  const values = new Set<string>();
  for (const item of items) {
    const value = readPath(item, key);
    for (const v of Array.isArray(value) ? value : [value]) {
      if (v !== undefined && v !== null && v !== "") values.add(String(v));
    }
  }
  return [...values].sort((a, b) => a.localeCompare(b));
}
