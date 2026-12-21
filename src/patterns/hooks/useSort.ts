import { useState, useMemo } from "react";

import { sortItems, type SortDirection } from "./listOps";

export type { SortDirection };


/**
 * Sorts an array by a key, with direction toggle.
 *
 * @example
 * const { sorted, sortKey, direction, sortBy, toggleDirection } = useSort({
 *   items: posts,
 *   defaultKey: "date",
 *   defaultDirection: "desc",
 * });
 */
export function useSort<T extends Record<string, any>>({
  items,
  defaultKey,
  defaultDirection = "asc",
}: {
  items: T[];
  defaultKey: keyof T;
  defaultDirection?: SortDirection;
}) {
  const [sortKey, setSortKey] = useState<keyof T>(defaultKey);
  const [direction, setDirection] = useState<SortDirection>(defaultDirection);

  const sorted = useMemo(
    () => sortItems(items, String(sortKey), direction),
    [items, sortKey, direction],
  );

  function sortBy(key: keyof T) {
    if (key === sortKey) {
      toggleDirection();
    } else {
      setSortKey(key);
      setDirection(defaultDirection);
    }
  }

  function toggleDirection() {
    setDirection((d) => (d === "asc" ? "desc" : "asc"));
  }

  return {
    sorted,
    sortKey,
    direction,
    sortBy,
    toggleDirection,
  };
}