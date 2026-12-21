import { useEffect, useState } from "react";

import { scrollSpy, type ScrollSpyOptions } from "../../dom/scrollSpy";

/**
 * The id of the section being read, from a list of heading ids.
 * The current section is the last heading that has passed the reading line
 * (30% down the viewport by default).
 *
 * @example
 * const active = useScrollSpy(["intro", "setup", "usage"]);
 */
export function useScrollSpy(ids: readonly string[], { line }: ScrollSpyOptions = {}): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("\n");

  useEffect(() => {
    return scrollSpy(key ? key.split("\n") : [], setActive, { line });
  }, [key, line]);

  return active;
}
