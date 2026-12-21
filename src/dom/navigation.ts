/**
 * True when going back in history stays on this site: the previous entry is one of
 * your pages (React Router style history state, or a same-origin referrer).
 */
export function canGoBack(): boolean {
  if (typeof window === "undefined" || window.history.length <= 1) return false;

  const state = window.history.state as { idx?: unknown } | null;
  if (state && typeof state.idx === "number") return state.idx > 0;

  try {
    return !!document.referrer && new URL(document.referrer).origin === window.location.origin;
  } catch {
    return false;
  }
}

/** Goes back when that stays on the site, otherwise to `fallback`. */
export function goBack(fallback: string, navigate: (href: string) => void = (href) => window.location.assign(href)): void {
  if (canGoBack()) window.history.back();
  else navigate(fallback);
}
