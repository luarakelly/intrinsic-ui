# Changelog

## Unreleased

- **Fix:** a column `Stack` no longer wraps by default. Wrapping a column had no benefit, and it
  made children as wide as their longest unbreakable line (code blocks, URLs), so the column could
  overflow its container on narrow screens. Rows still wrap by default; an explicit `wrap` prop
  still wins. This also affects everything built on a column `Stack` (`Card`, `Article`, `Aside`,
  `List`, …).
- **Fix:** the reset no longer hides checkboxes, radio buttons and range sliders
  (`appearance: none` left them invisible).
- **Fix:** `Text` accepts HTML attributes in its types (`id`, `aria-*`, …); they were already passed
  through at runtime.
- **Fix:** the `sticky` prop on `Header` / `Aside` works without Tailwind.
- **Fix:** `PageShell`'s default gap was an invalid value (`"12"`); it is now `"7"`.
- **Fix:** `--space-0` is defined, so `.p-0` and friends work.
- **Docs:** documentation site with live, resizable examples and a playground:
  https://luarakelly.github.io/intrinsic-ui/

## 0.1.0

First public release, extracted from the `ui-lib` folder of
[mursu-lab](https://github.com/luarakelly/mursu-lab) with its git history.

- Primitives, slots, semantic wrappers, patterns and hooks are exported from the package root.
- Styles ship as `@luarakelly/intrinsic-ui/styles.css`, and as single files under `css/*`.
- The feedback `Error` component is exported as `ErrorState`, so it never shadows the global `Error`.
- Supports React 18.2 and 19. ESM only, with TypeScript types.
