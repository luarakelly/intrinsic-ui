import { useEffect, useRef, useState } from "react";

import { hideOnScroll } from "../../dom/scroll";

export type UseHideOnScrollOptions = {
  /** Ignore movements smaller than this many px (default 4). */
  threshold?: number;
  /** Never hide in the first `offset` px of the page (default 0), e.g. the header's own height. */
  offset?: number;
  /** Turn it off (always visible). */
  disabled?: boolean;
};

/**
 * `true` while the page is being scrolled down, `false` once it scrolls back up.
 * For headers, bottom bars or floating buttons that get out of the way while reading.
 *
 * @example
 * const hidden = useHideOnScroll({ offset: 64 });
 * <nav data-hidden={hidden}>…</nav>
 */
export function useHideOnScroll({ threshold, offset = 0, disabled = false }: UseHideOnScrollOptions = {}): boolean {
  const [hidden, setHidden] = useState(false);
  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  useEffect(() => {
    if (disabled) {
      setHidden(false);
      return;
    }
    return hideOnScroll(setHidden, { threshold, offset: () => offsetRef.current });
  }, [threshold, disabled]);

  return hidden;
}
