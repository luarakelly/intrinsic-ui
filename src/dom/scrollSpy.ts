export type ScrollSpyOptions = {
  /**
   * The reading line, as a fraction of the visible height from the top (default 0.3):
   * the current section is the last one whose heading has passed this line.
   */
  line?: number;
  /**
   * The element that scrolls, when the headings are inside a scrolling panel or dialog
   * rather than the page. Default: the page.
   */
  root?: HTMLElement | null;
};

/**
 * Tracks which section is being read: calls `onChange(id)` with the id of the last heading
 * that has passed the reading line (the first one before any has, the last one at the very
 * bottom). Throttled to one check per frame.
 */
export function scrollSpy(
  ids: readonly string[],
  onChange: (id: string | null) => void,
  { line = 0.3, root = null }: ScrollSpyOptions = {},
): () => void {
  let current: string | null | undefined;
  let queued = false;

  const update = () => {
    queued = false;
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    let top: number, height: number, atBottom: boolean;
    if (root) {
      const rect = root.getBoundingClientRect();
      top = rect.top;
      height = root.clientHeight;
      atBottom = root.scrollTop + root.clientHeight >= root.scrollHeight - 2;
    } else {
      top = 0;
      height = window.innerHeight;
      atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    }

    const limit = top + height * line;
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

  const scroller: HTMLElement | Window = root ?? window;
  update();
  scroller.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    scroller.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}
