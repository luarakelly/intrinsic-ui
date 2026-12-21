import { useState, useMemo } from "react";

import { searchItems } from "./listOps";

/**
 * Filters an array of items by a search query against specified keys.
 *
 * @example
 * const { results, query, setQuery } = useSearch({
 *   items: posts,
 *   keys: ["title", "description"],
 * });
 *
 * // nested keys
 * const { results } = useSearch({
 *   items: users,
 *   keys: ["profile.name", "profile.email"],
 * });
 */
export function useSearch<T extends Record<string, any>>({
  items,
  keys,
}: {
  items: T[];
  keys: (keyof T | string)[];
}) {
  const [query, setQuery] = useState("");

  const results = useMemo(
    () => searchItems(items, query, keys as string[]),
    [items, query, keys],
  );

  function clear() {
    setQuery("");
  }

  return {
    results,
    query,
    setQuery,
    clear,
    hasQuery: query.trim().length > 0,
  };
}