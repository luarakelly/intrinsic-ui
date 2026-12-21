import { useState, useMemo, useCallback } from "react";

import { pageItems } from "./listOps";

/**
 * Handles pagination logic for any array of items.
 *
 * @example
 * const { paginated, page, totalPages, goNext, goPrevious, goTo } =
 *   usePagination({ items: posts, perPage: 4 });
 */
export function usePagination<T>({
  items,
  perPage = 10,
}: {
  items: T[];
  perPage?: number;
}) {
  const [page, setPage] = useState(1);

  // the page is clamped if the items shrink (e.g. after filtering)
  const { items: paginated, page: safePage, totalPages } = useMemo(
    () => pageItems(items, page, perPage),
    [items, page, perPage],
  );

  function goTo(n: number) {
    setPage(Math.min(Math.max(1, n), totalPages));
  }

  function goNext() {
    goTo(safePage + 1);
  }

  function goPrevious() {
    goTo(safePage - 1);
  }

  // stable identity, so callers can list it in effect dependencies
  const reset = useCallback(() => {
    setPage(1);
  }, []);

  return {
    paginated,
    page: safePage,
    totalPages,
    hasPrevious: safePage > 1,
    hasNext: safePage < totalPages,
    goTo,
    goNext,
    goPrevious,
    reset,
  };
}