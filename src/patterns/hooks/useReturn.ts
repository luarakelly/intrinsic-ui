import { useCallback, useMemo, useRef } from "react";

import { canGoBack as defaultCanGoBack } from "../../dom/navigation";

export type UseReturnOptions = {
  /** Where to go when there is no page of this site to go back to (direct link, new tab). */
  fallback: string;
  /** How to move to a URL: pass your router's navigate. Defaults to a normal page load. */
  navigate?: (href: string) => void;
  /** Overrides how "is there a page of ours to go back to?" is decided. */
  canGoBack?: () => boolean;
};

/**
 * Return links that go back where the visitor came from (keeping their scroll position
 * and filters), or to a fixed page when they arrived from elsewhere.
 *
 * Spread `href` and `onClick` on a link: it still works without JavaScript and with
 * middle-click / ctrl-click, which open `fallback`.
 *
 * @example
 * const back = useReturn({ fallback: "/blog/" });
 * <a href={back.href} onClick={back.onClick}>← Back to the blog</a>
 * <button onClick={back.back}>Back</button>      // back, or the fallback
 * <button onClick={() => back.to("/")}>Home</button> // always to that page
 */
export function useReturn({ fallback, navigate, canGoBack }: UseReturnOptions) {
  const options = useRef({ fallback, navigate, canGoBack });
  options.current = { fallback, navigate, canGoBack };

  const to = useCallback((href: string) => {
    const go = options.current.navigate ?? ((h: string) => window.location.assign(h));
    go(href);
  }, []);

  const back = useCallback(() => {
    const check = options.current.canGoBack ?? defaultCanGoBack;
    if (check()) window.history.back();
    else to(options.current.fallback);
  }, [to]);

  const onClick = useCallback(
    (event: { defaultPrevented: boolean; button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; preventDefault: () => void }) => {
      // let the browser handle new tabs, new windows and downloads
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const check = options.current.canGoBack ?? defaultCanGoBack;
      if (check()) {
        event.preventDefault();
        window.history.back();
      } else if (options.current.navigate) {
        event.preventDefault();
        options.current.navigate(options.current.fallback);
      }
      // otherwise the link's own href (the fallback) does the work
    },
    [],
  );

  return useMemo(() => ({ href: fallback, onClick, back, to }), [fallback, onClick, back, to]);
}
