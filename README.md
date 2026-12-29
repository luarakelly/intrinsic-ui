# intrinsic-ui

**Headless React layout primitives that are responsive by construction.**
No breakpoint props, no `isMobile`, no mobile variants: layouts adapt because of how they
are built.

## 🌐 Live site: [luarakelly.github.io/intrinsic-ui](https://luarakelly.github.io/intrinsic-ui/)

See the library in action before you install it:

- **[Documentation](https://luarakelly.github.io/intrinsic-ui/getting-started)**: every
  component with live examples in frames you can resize, plus the code for each one.
- **[Playground](https://luarakelly.github.io/intrinsic-ui/playground)**: build a layout, drag it
  from phone to desktop width, and copy the JSX.

The site itself is built with intrinsic-ui.

## Install

Install a release straight from GitHub:

```sh
pnpm add https://github.com/luarakelly/intrinsic-ui/releases/download/v0.4.0/luarakelly-intrinsic-ui-0.4.0.tgz
# or: npm install <the same URL>
```

Every [release](https://github.com/luarakelly/intrinsic-ui/releases) has its own `.tgz`. Change
the version in the URL to upgrade. The package is not on npm yet; once it is, this becomes
`pnpm add @luarakelly/intrinsic-ui`, with no code changes.

Requires React 18.2 or 19.

---

## Philosophy

> Components should not know about screen sizes.

Responsiveness comes from **intrinsic layout**: flex wrapping, grid auto-fit, `min-width`
constraints and fluid (`clamp()`) spacing tokens. It does not come from viewport detection or
conditional rendering. The library is **headless**: it decides structure and spacing, and your
app decides colours, fonts and look.

---

## Quick start

Load the styles once, at your app's entry or root layout:

```ts
import "@luarakelly/intrinsic-ui/styles.css";
```

Then compose:

```tsx
import { Section, Stack, Text, Collection, Card, Button } from "@luarakelly/intrinsic-ui";

export function Posts({ posts }) {
  return (
    <Section gap="6">
      <Stack gap="2">
        <Text as="h2">Latest posts</Text>
        <Text as="p">Cards wrap to fit the space, with no breakpoints.</Text>
      </Stack>

      {/* renders a <ul>; every child is wrapped in an <li> */}
      <Collection minColumnWidth="18rem" gap="4">
        {posts.map((post) => (
          <Card key={post.slug} gap="3">
            <Text as="h3">{post.title}</Text>
            <Button as="a" href={`/blog/${post.slug}`}>Read</Button>
          </Card>
        ))}
      </Collection>
    </Section>
  );
}
```

`gap` and `minWidth` accept a scale token from `"0"` to `"9"`, which maps to fluid `--space-*`
variables, or any CSS length.

### Styles

| Import | Contains |
| :-- | :-- |
| `@luarakelly/intrinsic-ui/styles.css` | Everything: tokens, utilities and the reset |
| `@luarakelly/intrinsic-ui/css/foundation/spacing.css` | Single files, if you want only some of it (for example, to skip the reset) |

The tokens are plain CSS custom properties (`--space-*`, typography, sizing, motion and z-index
scales), so you can override any of them in your own stylesheet.

---

## Architecture

```
css tokens → primitives → semantic wrappers → patterns
```

Each layer imports only from the layer below it. That keeps every layer replaceable and lets the
system grow by addition rather than modification.

### Primitives

The foundational building blocks. They know nothing about application logic or visual style.
Most accept an `as` prop for polymorphism.

| Primitive | Purpose |
| :-- | :-- |
| `Stack` | Sequential one-dimensional layout (rows wrap by default) |
| `Flex` | Lower-level flexbox primitive under `Stack` |
| `Grid` | Two-dimensional layout; `minColumnWidth` gives auto-fit columns |
| `Container` | Width-constrained content area |
| `Text` | Semantic typography (`span`, `p`, `h1`–`h6`, …) with `truncate` |
| `Tag` | A small label; a filter chip as a button with `aria-pressed` |
| `Button` | Action, or link with `as="a"`; defaults to `type="button"` |
| `Input` | Form input |
| `Image` | Image |
| `Loader`, `ProgressBar`, `Empty`, `ErrorState`, `Success`, `Toast` | Feedback states |

### Semantic wrappers

Meaningful names for common layout patterns. Each one extends `Stack` or `Grid`, so the layout
props work the same across all of them.

| Wrapper | Purpose |
| :-- | :-- |
| `AppShell`, `PageShell` | Page-level frames |
| `Header`, `Footer`, `Hero` | Page regions |
| `Section` | A logical page area (supports `responsiveColumns`) |
| `Article` | Long-form content |
| `Aside` | Supporting content: filters, search, metadata |
| `Card` | Content container |
| `Collection` | A grid rendered as a valid `<ul>` |
| `List` | Sequential items |
| `Navigation` | Link groups |
| `Steps` | An ordered process or timeline |

### Patterns

The only layer that may own state.

- **Static:** `StepItem`, a single step in a timeline or roadmap
- **Interactive:** `Dropdown` (handles click-outside and Escape), `FloatingCore`, `Pagination`,
  `TableOfContents`, `Modal` (an overlay for any content, on the native `<dialog>`), `MenuSheet`
  (a menu button and the sheet it unfolds under the header), `Table`
  (a data table with sortable columns that scrolls sideways when too wide)
- **Hooks:**
  - `useSearch`: fuzzy search over a keyed dataset
  - `useFilter`: multi-key tag filtering in `and` / `or` mode
  - `useSort`: sort by field and direction
  - `usePagination`: page slicing and navigation state
  - `useFetch`: data fetching with loading and error state
  - `useToggle`, `useClickOutside`, `useEscapeKey`, `useFloatingPosition`

---

## Golden rules

- Use `Stack` by default, and `Grid` only for collections.
- No `isMobile`, no breakpoint props, no layout switching.
- Each layer imports only from the layer below it.
- Responsive behaviour emerges from layout, never from conditional rendering.

---

## Frameworks

- **Astro, Vite, Remix:** import the CSS once and use the components.
- **Next.js (app router):** the bundle is marked `"use client"`, so you can import components
  directly into Server Components.

---

## Development

```sh
pnpm install
pnpm check      # lint, typecheck, tests and build
pnpm dev        # rebuild on change
pnpm docs:dev   # docs site at localhost:4321/intrinsic-ui, using the live source
```

The docs site lives in [`site/`](./site) (Astro + MDX). Every example there is a real file in
`site/src/demos/`, rendered live and shown as code. It deploys to GitHub Pages on every push to
`main` that touches `src/` or `site/`.

To try local changes in another project without publishing:

```sh
# in this repo
pnpm build && pnpm link --global
# in the other project
pnpm link --global @luarakelly/intrinsic-ui
```

### Releasing

1. Update `version` in `package.json` and add an entry to `CHANGELOG.md`.
2. Commit, then tag and push: `git tag v0.2.0 && git push --follow-tags`.
3. The **Release** workflow runs the checks, creates a GitHub Release with the package `.tgz`
   attached and, once the `NPM_PUBLISH` repository variable is `true`, publishes to npm with
   provenance.

---

## License

[MIT](./LICENSE)
