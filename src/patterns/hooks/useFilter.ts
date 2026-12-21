import { useState, useMemo } from "react";

import { filterItems } from "./listOps";

/**
 * Filters an array by one or more active values on a given key.
 * Active values are cumulative — all must match.
 * Toggling an active value removes it.
 *
 * @example
 * // single key, multiple active values (AND logic)
 * const { results, active, toggle, clear } = useFilter({
 *   items: posts,
 *   key: "tags",
 * });
 *
 * // OR logic instead of AND
 * const { results } = useFilter({
 *   items: posts,
 *   key: "tags",
 *   mode: "or",
 * });
 */
export function useFilter<T extends Record<string, any>>({
  items,
  key,
  mode = "and",
}: {
  items: T[];
  key: keyof T;
  mode?: "and" | "or";
}) {
  const [active, setActive] = useState<string[]>([]);

  const results = useMemo(
    () => filterItems(items, String(key), active, mode),
    [items, active, key, mode],
  );

  function toggle(value: string) {
    setActive((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  }

  function set(values: string[]) {
    setActive(values);
  }

  function clear() {
    setActive([]);
  }

  function isActive(value: string) {
    return active.includes(value);
  }

  return {
    results,
    active,
    toggle,
    set,
    clear,
    isActive,
    hasActive: active.length > 0,
  };
}