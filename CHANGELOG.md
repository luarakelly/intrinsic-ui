# Changelog

## 0.1.0

First public release, extracted from the `ui-lib` folder of
[mursu-lab](https://github.com/luarakelly/mursu-lab) with its git history.

- Primitives, slots, semantic wrappers, patterns and hooks are exported from the package root.
- Styles ship as `@luarakelly/intrinsic-ui/styles.css`, and as single files under `css/*`.
- The feedback `Error` component is exported as `ErrorState`, so it never shadows the global `Error`.
- Supports React 18.2 and 19. ESM only, with TypeScript types.
