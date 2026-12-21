import { useEffect, useState, type RefObject } from "react";

import { scrollSpy } from "../../dom/scrollSpy";

export type UseScrollSpyOptions = {
  /** The reading line, as a fraction of the visible height (default 0.3). */
  line?: number;
  /** The scrolling panel holding the headings, when it isn't the page. */
  root?: RefObject<HTMLElement | null>;
};

/**
 * The id of the section being read, from a list of heading ids.
 * The current section is the last heading that has passed the reading line
 * (30% down the viewport, or down `root`, by default).
 *
 * @example
 * const active = useScrollSpy(["intro", "setup", "usage"]);
 * const inPanel = useScrollSpy(ids, { root: panelRef });
 */
export function useScrollSpy(ids: readonly string[], { line, root }: UseScrollSpyOptions = {}): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("\n");

  useEffect(() => {
    return scrollSpy(key ? key.split("\n") : [], setActive, { line, root: root?.current ?? null });
  }, [key, line, root]);

  return active;
}
