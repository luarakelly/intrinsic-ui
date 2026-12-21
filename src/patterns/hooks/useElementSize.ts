import { useEffect, useState, type RefObject } from "react";

import { observeSize, type ElementSize } from "../../dom/size";

export type UseElementSizeOptions = {
  /** Also keep this CSS variable equal to the element's height in px, e.g. "--sticky-top". */
  cssVar?: string;
  /** Where to set `cssVar` (default: <html>). */
  target?: HTMLElement | null;
};

/**
 * The element's current size (border box), updated as it resizes.
 * With `cssVar`, also publishes its height for CSS, e.g. so things can stick just under a header.
 *
 * @example
 * const ref = useRef<HTMLElement>(null);
 * const { height } = useElementSize(ref, { cssVar: "--sticky-top" });
 * <Stack ref={ref}>…</Stack>
 */
export function useElementSize(
  ref: RefObject<Element | null>,
  { cssVar, target }: UseElementSizeOptions = {},
): ElementSize {
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const host = target ?? document.documentElement;
    const stop = observeSize(element, (next) => {
      setSize((prev) => (prev.width === next.width && prev.height === next.height ? prev : next));
      if (cssVar) host.style.setProperty(cssVar, `${next.height}px`);
    });
    return () => {
      stop();
      if (cssVar) host.style.removeProperty(cssVar);
    };
  }, [ref, cssVar, target]);

  return size;
}
