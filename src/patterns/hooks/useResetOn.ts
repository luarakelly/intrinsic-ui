import { useEffect, useRef } from "react";

/**
 * Runs `reset` whenever one of `deps` changes, but not on the first render.
 * Typical use: go back to page 1 when the search or the filters change.
 *
 * Deps are compared one by one with Object.is, like an effect's dependencies,
 * and `reset` is always the latest one passed (no need to memoise it).
 * Safe under React StrictMode: the second mount does not count as a change.
 *
 * @example
 * useResetOn([search.query, filter.active], pagination.reset);
 */
export function useResetOn(deps: readonly unknown[], reset: () => void): void {
  const latest = useRef(reset);
  latest.current = reset;

  const previous = useRef<readonly unknown[] | null>(null);

  useEffect(() => {
    const prev = previous.current;
    previous.current = deps;
    if (prev === null) return; // first render

    const changed =
      prev.length !== deps.length || deps.some((dep, i) => !Object.is(dep, prev[i]));
    if (changed) latest.current();
    // the caller's deps are the dependencies
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
