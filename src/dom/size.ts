export type ElementSize = { width: number; height: number };

/** Calls `onChange` with the element's border-box size now and on every resize. */
export function observeSize(element: Element, onChange: (size: ElementSize) => void): () => void {
  const read = () => {
    const rect = element.getBoundingClientRect();
    onChange({ width: rect.width, height: rect.height });
  };
  read();
  if (typeof ResizeObserver === "undefined") return () => {};
  const observer = new ResizeObserver(read);
  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * Keeps a CSS variable (on <html> by default) equal to the element's height in px,
 * e.g. publishHeight(header, "--sticky-top") so other things can stick just under it.
 */
export function publishHeight(
  element: Element,
  cssVar: string,
  target: HTMLElement = document.documentElement,
): () => void {
  const stop = observeSize(element, ({ height }) => target.style.setProperty(cssVar, `${height}px`));
  return () => {
    stop();
    target.style.removeProperty(cssVar);
  };
}
