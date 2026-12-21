// Playground state, recipes, URL sharing and JSX code generation.

export type Kind = "stack" | "grid" | "sidebar";
export type Direction = "row" | "column";
export type Align = "stretch" | "flex-start" | "center" | "flex-end";
export type Justify = "flex-start" | "center" | "flex-end" | "space-between";

export type Config = {
  kind: Kind;
  gap: number; // spacing token 0–9
  count: number; // number of items
  varied: boolean; // items with different content lengths
  // stack
  direction: Direction;
  wrap: boolean;
  align: Align;
  justify: Justify;
  itemBasis: number; // rem, 0 = natural width
  itemGrow: boolean;
  // grid
  minColumnWidth: number; // rem
  // sidebar
  sidebarWidth: number; // rem
  contentMin: number; // %
  sidebarSticky: boolean; // the sidebar stays in view while the content scrolls
};

export const DEFAULTS: Config = {
  kind: "grid",
  gap: 3,
  count: 6,
  varied: false,
  direction: "row",
  wrap: true,
  align: "stretch",
  justify: "flex-start",
  itemBasis: 0,
  itemGrow: false,
  minColumnWidth: 12,
  sidebarWidth: 12,
  contentMin: 60,
  sidebarSticky: false,
};

export const RECIPES: { name: string; hint: string; config: Partial<Config> }[] = [
  {
    name: "Card grid",
    hint: "Auto-fit columns with a minimum width.",
    config: { kind: "grid", minColumnWidth: 12, gap: 3, count: 6, varied: false },
  },
  {
    name: "Equal columns that stack",
    hint: "Items share the row, then wrap and fill.",
    config: { kind: "stack", direction: "row", wrap: true, itemBasis: 10, itemGrow: true, gap: 3, count: 3, varied: false, align: "stretch", justify: "flex-start" },
  },
  {
    name: "Tag cloud",
    hint: "Natural-width items that wrap.",
    config: { kind: "stack", direction: "row", wrap: true, itemBasis: 0, itemGrow: false, gap: 2, count: 10, varied: true, align: "center", justify: "flex-start" },
  },
  {
    name: "Toolbar",
    hint: "Spread across the row; wraps when narrow.",
    config: { kind: "stack", direction: "row", wrap: true, itemBasis: 0, itemGrow: false, gap: 3, count: 3, varied: true, align: "center", justify: "space-between" },
  },
  {
    name: "Vertical list",
    hint: "The default Stack.",
    config: { kind: "stack", direction: "column", wrap: false, itemBasis: 0, itemGrow: false, gap: 2, count: 4, varied: false, align: "stretch", justify: "flex-start" },
  },
  {
    name: "Sidebar + content",
    hint: "Side by side until the content gets too narrow.",
    config: { kind: "sidebar", sidebarWidth: 12, contentMin: 60, gap: 4 },
  },
  {
    name: "Sticky sidebar",
    hint: "The sidebar stays in view while the content scrolls.",
    config: { kind: "sidebar", sidebarWidth: 12, contentMin: 60, gap: 4, sidebarSticky: true },
  },
];

const LABELS = [
  "One", "Two words", "A slightly longer item", "Four", "Number five", "Six",
  "Seven is a longer label", "Eight", "Nine", "Ten: the longest label here", "Eleven", "Twelve",
];

export function itemLabels(config: Config): string[] {
  return Array.from({ length: config.count }, (_, i) => (config.varied ? LABELS[i] : `Item ${i + 1}`));
}

/* ─── URL sharing ────────────────────────────────────── */

export function toHash(config: Config): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(config)) {
    if (value !== DEFAULTS[key as keyof Config]) params.set(key, String(value));
  }
  return params.toString();
}

export function fromHash(hash: string): Config {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const config: Config = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS) as (keyof Config)[]) {
    const raw = params.get(key);
    if (raw === null) continue;
    const fallback = DEFAULTS[key];
    const value = typeof fallback === "number" ? Number(raw) : typeof fallback === "boolean" ? raw === "true" : raw;
    if (typeof fallback === "number" && Number.isNaN(value)) continue;
    (config as Record<string, unknown>)[key] = value;
  }
  return config;
}

/* ─── Code generation ────────────────────────────────── */

function props(entries: [string, string | number | boolean | undefined][]): string {
  return entries
    .filter(([, value]) => value !== undefined && value !== false)
    .map(([key, value]) => {
      if (value === true) return ` ${key}`;
      if (typeof value === "number") return ` ${key}={${value}}`;
      return ` ${key}="${value}"`;
    })
    .join("");
}

export function generateCode(config: Config): string {
  const labels = itemLabels(config);
  const gap = String(config.gap);

  if (config.kind === "grid") {
    const items = labels.map((label) => `      <div className="box">${label}</div>`).join("\n");
    return `import { Grid } from "@luarakelly/intrinsic-ui";

export function Layout() {
  return (
    <Grid${props([["minColumnWidth", `${config.minColumnWidth}rem`], ["gap", gap === "4" ? undefined : gap]])}>
${items}
    </Grid>
  );
}`;
  }

  if (config.kind === "sidebar") {
    return `import { Aside, Stack } from "@luarakelly/intrinsic-ui";

export function Layout() {
  return (
    <Stack${props([
      ["direction", "row"],
      ["gap", gap === "3" ? undefined : gap],
      // a sticky child needs room to move: don't stretch it to the row's height
      ["align", config.sidebarSticky ? "flex-start" : undefined],
    ])}>
      <Aside${config.sidebarSticky ? " sticky" : ""} basis="${config.sidebarWidth}rem" grow={1}>
        Sidebar
      </Aside>
      <Stack as="main" basis="0" grow={999} minWidth="${config.contentMin}%">
        Main content
      </Stack>
    </Stack>
  );
}`;
  }

  const itemProps = props([
    ["basis", config.itemBasis > 0 ? `${config.itemBasis}rem` : undefined],
    ["grow", config.itemGrow ? 1 : undefined],
  ]);
  const itemTag = itemProps ? "Stack" : "div";
  const items = labels
    .map((label) => `      <${itemTag}${itemProps} className="box">${label}</${itemTag}>`)
    .join("\n");

  return `import { Stack } from "@luarakelly/intrinsic-ui";

export function Layout() {
  return (
    <Stack${props([
      ["direction", config.direction === "column" ? undefined : "row"],
      ["gap", gap === "3" ? undefined : gap],
      // rows wrap by default, columns don't: only print a wrap that differs
      ["wrap", config.wrap === (config.direction === "row") ? undefined : config.wrap ? "wrap" : "nowrap"],
      ["align", config.align === "stretch" ? undefined : config.align],
      ["justify", config.justify === "flex-start" ? undefined : config.justify],
    ])}>
${items}
    </Stack>
  );
}`;
}
