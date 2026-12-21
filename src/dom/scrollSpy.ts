export type ScrollSpyOptions = {
  /**
   * The reading line, as a fraction of the viewport height from the top (default 0.3):
   * the current section is the last one whose heading has passed this line.
   */
  line?: number;
};

/**
 * Tracks which section is being read: calls `onChange(id)` with the id of the last heading
 * that has passed the reading line (the first one before any has, the last one at the very
 * bottom of the page). Throttled to one check per frame.
 */
export function scrollSpy(
  ids: readonly string[],
  onChange: (id: string | null) => void,
  { line = 0.3 }: ScrollSpyOptions = {},
): () => void {
  let current: string | null | undefined;
  let queued = false;

  const update = () => {
    queued = false;
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const limit = window.innerHeight * line;
    const passed = headings.filter((h) => h.getBoundingClientRect().top < limit);
    const next = atBottom ? headings[headings.length - 1].id : (passed.at(-1) ?? headings[0]).id;

    if (next !== current) {
      current = next;
      onChange(next);
    }
  };

  const schedule = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
