export type HideOnScrollOptions = {
  /** Ignore movements smaller than this many px (default 4). */
  threshold?: number;
  /** Never hide while scrolled less than this many px from the top (default 0), e.g. the header's height. */
  offset?: number | (() => number);
};

/**
 * Calls `onChange(true)` when the page scrolls down and `onChange(false)` when it scrolls
 * back up: the hide-on-scroll behaviour of headers and bottom bars. Throttled to one
 * check per frame.
 */
export function hideOnScroll(
  onChange: (hidden: boolean) => void,
  { threshold = 4, offset = 0 }: HideOnScrollOptions = {},
): () => void {
  let last = window.scrollY;
  let hidden = false;
  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    if (Math.abs(y - last) <= threshold) return;
    const top = typeof offset === "function" ? offset() : offset;
    const next = y > last && y > top;
    last = y;
    if (next !== hidden) {
      hidden = next;
      onChange(hidden);
    }
  };

  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}
