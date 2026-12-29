# Changelog

## Unreleased

- **Add:** `MenuSheet`: a menu button and the sheet it opens, a panel that unfolds under the
  element it hangs from (such as the header) across its whole width, for a site's links on small
  screens. The button has `aria-expanded`, and its name and icon change. It closes with the
  button, Escape (focus returns to the button), a press or the focus outside, or a followed link;
  pass the header as `within` so its other buttons don't close it. Closed, the sheet is `inert`.
  Controlled (`open`, `onOpenChange`) or not (`defaultOpen`). Default look in
  `:where(.menu-button)` and `:where(.menu-sheet)` (`css/utils/overlays.css`).

## 0.4.0

- **Add:** `Modal`: an overlay that shows any children on top of the page. It is the native
  `<dialog>` opened with `showModal()`, so focus moves in, the page behind is inert (no clicks,
  Tab never reaches it), and focus returns to the opener. Escape, a backdrop click or a `<form method="dialog">` call
  `onClose`; you own `open`. Default look in `:where(.modal)` (`css/utils/overlays.css`); the
  page does not scroll behind it.
- **Add:** `Tag`: a small label for a topic, status or technology, as a `span`, `li`, `a` or
  `button`. As a button it is a filter chip (`type="button"`, the selected look with
  `aria-pressed` or `aria-current`). Default look in `:where(.tag)` (`css/utils/content.css`).
- **Add:** `Table`: a data table from `columns` and `rows`. Cells show their field (dates and
  arrays formatted) or what `render` returns; `rowHeader` columns are `<th scope="row">`.
  `sortable` columns sort from their heading (again to reverse), with `aria-sort`; uncontrolled
  (`defaultSort`) or controlled (`sort`, `onSortChange`), and `sortRows={false}` for rows sorted
  elsewhere. A wide table scrolls sideways in its wrapper, a keyboard-scrollable region when it
  has a caption. `empty` shows when there are no rows. Default look in `:where(.table)`; only
  `align` and `width` are inline.

## 0.3.1

- **Fix:** the wrappers' own defaults no longer override your classes either: `List` (a column,
  gap 4), `Navigation` (a wrapping, centred row, gap 4), `Collection` (columns of at least 18rem,
  and its `<li>`s), `Hero` (columns of at least 20rem, centred, gap 8), `Steps` (no gap),
  `FormField` (gap 1), `Section` (full width) and `Image` (block, `max-width: 100%`,
  `height: auto`). They were passed as props, so they ended up inline. They now come from
  `css/utils/wrappers.css`; the props you pass are still inline.

## 0.3.0

- **Fix:** `Flex`, `Stack`, `Grid` and `Text` (and so every wrapper built on them: `Header`,
  `Aside`, `Card`, `Section`, `Collection`...) no longer override your classes. Their defaults
  were inline styles, so a `gap-2`, a `hide` or a `flex-wrap` of yours never applied. The defaults
  now come from `:where(.flex)`, `:where(.stack)`, `:where(.grid)` and `:where(.text)` in
  `styles.css` (also `css/utils/primitives.css`); only the props you pass are set inline, and
  those still win. Load `styles.css`: without it, these components get no default layout.
- **Fix:** `Button` no longer overrides your classes. Its default look (centred content, a small gap,
  touch-size height, no underline, no wrapping) used to be inline styles, which beat any class, so
  a `gap-4` or a hover underline of yours never applied. It now comes from `:where(.button)` in
  `styles.css` (also `css/utils/buttons.css`); only the `gap` and `fullWidth` you pass are inline.
- **Remove:** the slot components `Left`, `Center`, `Right`, `ColumnTop`, `ColumnCenter` and
  `ColumnBottom`, and their docs page. Nothing in the library used them, and each was a `Stack`
  with preset props. Use `Stack` with the same props instead: `Left` was
  `<Stack direction="row" align="center" shrink={0} minWidth={0}>`, `Center` added `grow={1}`
  and `justify="center"`, `Right` added `justify="flex-end"`, and the column ones were
  `<Stack direction="column">` with `justify` or `grow={1}`.

## 0.2.0

- **Add:** `useInstallPWA()`: whether and how the site can be installed as an app (`status`:
  `prompt`, `ios`, `manual` or `installed`) and `install()`. `/dom` has `installPromptScript` for an
  inline `<head>` script (the browser's prompt fires before React loads), plus
  `captureInstallPrompt`, `promptInstall`, `getInstallStatus`, `isStandalone` and `isIos`.
- **Add:** `Textarea` and `Select`, bare like `Input`; all three forward their ref.
- **Add:** `FormField`: a label, one control, a hint and an error, connected for screen readers
  (`htmlFor`, `aria-describedby`, `aria-invalid`, `required`). Takes any control, or a function that
  receives the props. Default looks in zero-specificity CSS.
- **Add:** `useScrollSpy(ids)`: the id of the section being read. `TableOfContents`: links to the
  page's headings in a labelled `nav`, the current one marked `aria-current="location"`, nested
  items indented by `depth`, no bullets. `root` follows a scrolling panel instead of the page.
  `/dom` has `scrollSpy(ids, onChange)` for pages without React.
- **Add:** a `sticky` prop on `Stack` (and so on everything built on it): `sticky` keeps the element
  just under a sticky `Header`, `sticky="2rem"` at that distance from the top. `Aside sticky` now
  sticks under the header instead of behind it; use `sticky="0"` for the old behaviour.
- **Add:** `Header hideOnScroll`: slides away while scrolling down, back on scroll up or keyboard
  focus. A sticky `Header` publishes its height as `--sticky-top` (0 while hidden).
- **Add:** `useElementSize(ref, { cssVar })` and `useHideOnScroll()`, and as plain functions in
  `/dom`: `observeSize`, `publishHeight`, `hideOnScroll`. `Header` and `Aside` forward refs;
  `mergeRefs` combines refs.
- **Add:** `useReturn({ fallback })`: a back link that returns to the previous page when it is one of
  yours (keeping scroll and filters), else goes to `fallback`. `back()` and `to(href)` for any trigger;
  takes your router's `navigate`.
- **Add:** a `@luarakelly/intrinsic-ui/dom` entry: the behaviours as plain functions with no React
  (for Astro scripts or any page). Starts with `canGoBack()` and `goBack(fallback)`.
- **Add:** `useHookCollection(items, steps)`: search, filter, sort and paginate one list in a single
  hook. Steps (`step.search`, `step.filter`, `step.sort`, `step.paginate`) run in order; any change
  sends the pagination after it back to page 1. Filters can be single-choice (`multiple: false`)
  and list their `options` for chips; `reset()` clears everything.
- **Add:** the list operations as plain functions: `searchItems`, `filterItems`, `sortItems`,
  `pageItems`, `compareValues`, `readPath`. `useSearch`, `useFilter`, `useSort` and
  `usePagination` now use them; `useFilter` also reads dotted keys.
- **Add:** `useResetOn(deps, fn)`: runs `fn` when one of `deps` changes, never on the first render
  (e.g. back to page 1 when the search changes). StrictMode-safe.
- **Add:** `Flex` and `Stack` forward their `ref` to the rendered element (React 18 too), so hooks
  that need the DOM node work on them.

## 0.1.3

- **Fix:** `Empty`, `ErrorState`, `Success` and `Toast` no longer override your classes. They set
  their font, colour, padding and alignment inline, so a class like `font-mono` or `text-left` had
  no effect. The font is now inherited from the surrounding text, and the other defaults come from
  zero-specificity CSS (`.empty-state`, `.error-state`, `.success-state`, `.toast`), so any class
  wins. The `style` prop still works.

## 0.1.2

- **Fix:** the `hidden` attribute hides `Stack`, `Flex`, `Grid` and everything built on them.
  Their inline `display` used to win over the browser's `[hidden]` rule.
- **Add:** margin utilities on the spacing scale: `.m-*`, `.mx-*`, `.my-*`, `.mt-*`, `.mr-*`,
  `.mb-*`, `.ml-*` (`0`–`9`). Before, only `.mx-auto` / `.my-auto` existed, so classes like `mt-4`
  silently did nothing.
- **Fix:** the border classes work on their own. `.border-t`, `.border-b`, `.border-2`, … only set a
  width and drew nothing, because no border style was set; the reset now gives every element a
  solid style and `--border-color`, at zero width. `.border` no longer overrides `.border-dashed` /
  `.border-dotted` or the border colour your CSS sets.
- **Fix:** `--border-color` defaults to a faint tint of the text colour (like `.divider`) instead of
  the full text colour, which drew white borders on dark themes. Set it to your theme:
  `--border-color: var(--border);`

## 0.1.1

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
