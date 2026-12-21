// Playground state, recipes, URL sharing and JSX code generation.

export type Kind = "stack" | "grid" | "sidebar" | "tags" | "table" | "modal";
export type ModalContent = "message" | "form" | "table";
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
  // tags
  chips: boolean; // buttons you can press, instead of labels
  // table
  tableRows: number;
  tableSortable: boolean;
  tableCaption: boolean;
  // modal
  modalContent: ModalContent;
  modalWidth: number; // rem, the most it grows to
  modalBackdrop: boolean; // a click on the backdrop closes it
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
  chips: false,
  tableRows: 7,
  tableSortable: true,
  tableCaption: true,
  modalContent: "message",
  modalWidth: 40,
  modalBackdrop: true,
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
  {
    name: "Filter chips",
    hint: "Tags as buttons you can press.",
    config: { kind: "tags", chips: true, gap: 2, count: 8 },
  },
  {
    name: "Sortable table",
    hint: "Click a heading to sort; scrolls sideways when narrow.",
    config: { kind: "table", tableRows: 7, tableSortable: true, tableCaption: true },
  },
  {
    name: "Modal with a form",
    hint: "Any content in an overlay.",
    config: { kind: "modal", modalContent: "form", modalWidth: 28 },
  },
];

/* ─── Real data for the tags, the table and the modal ── */

/** Some of the library's own components, as tags. */
export const TAG_LABELS = [
  "Stack", "Grid", "Text", "Tag", "Button", "Image",
  "Card", "List", "Modal", "Table", "Dropdown", "Pagination",
];

/** The library's releases: the tag's date and commit count from git, the changes from the changelog. */
export const RELEASES = [
  { version: "0.1.0", date: "2026-12-16", commits: 70, changes: "First release" },
  { version: "0.1.1", date: "2026-12-16", commits: 75, changes: "6 fixes, docs" },
  { version: "0.1.2", date: "2026-12-21", commits: 80, changes: "1 addition, 3 fixes" },
  { version: "0.1.3", date: "2026-12-21", commits: 83, changes: "1 fix" },
  { version: "0.2.0", date: "2026-12-21", commits: 97, changes: "13 additions" },
  { version: "0.3.0", date: "2026-12-21", commits: 102, changes: "2 fixes, 1 removal" },
  { version: "0.3.1", date: "2026-12-21", commits: 105, changes: "1 fix" },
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

function releasesCode(rows: number): string {
  return RELEASES.slice(0, rows)
    .map((r) => `  { version: "${r.version}", date: "${r.date}", commits: ${r.commits}, changes: "${r.changes}" },`)
    .join("\n");
}

function tableCode(config: Config, indent: string): string {
  const sortable = config.tableSortable ? ", sortable: true" : "";
  return [
    `<Table`,
    ...(config.tableCaption ? [`  caption="Releases"`] : []),
    `  rows={releases}`,
    `  rowKey="version"`,
    `  columns={[`,
    `    { key: "version", header: "Version", rowHeader: true${sortable} },`,
    `    {`,
    `      key: "date",`,
    `      header: "Date",${sortable ? " sortable: true," : ""}`,
    `      render: (r) => <time dateTime={r.date} style={{ whiteSpace: "nowrap" }}>{r.date}</time>,`,
    `    },`,
    `    { key: "commits", header: "Commits", align: "end"${sortable} },`,
    `    { key: "changes", header: "Changes" },`,
    `  ]}`,
    `  empty="No releases"`,
    `/>`,
  ].map((line) => indent + line).join("\n");
}

function tagsCode(config: Config, gap: string): string {
  const tags = JSON.stringify(TAG_LABELS.slice(0, config.count));
  if (config.chips) {
    return `import { useState } from "react";
import { Stack, Tag } from "@luarakelly/intrinsic-ui";

const tags = ${tags};

export function Chips() {
  const [active, setActive] = useState<string[]>([]);
  const toggle = (tag: string) =>
    setActive((a) => (a.includes(tag) ? a.filter((t) => t !== tag) : [...a, tag]));

  return (
    <Stack${props([["direction", "row"], ["gap", gap === "3" ? undefined : gap]])} role="group" aria-label="Filter">
      {tags.map((tag) => (
        <Tag as="button" key={tag} aria-pressed={active.includes(tag)} onClick={() => toggle(tag)}>
          {tag}
        </Tag>
      ))}
    </Stack>
  );
}`;
  }
  return `import { List, Tag } from "@luarakelly/intrinsic-ui";

const tags = ${tags};

export function Tags() {
  return (
    <List${props([["direction", "row"], ["gap", gap === "4" ? undefined : gap]])}>
      {tags.map((tag) => <Tag as="li" key={tag}>{tag}</Tag>)}
    </List>
  );
}`;
}

function modalCode(config: Config): string {
  const extra =
    (config.modalBackdrop ? "" : " closeOnBackdrop={false}") +
    (config.modalWidth === 40 ? "" : ` style={{ maxWidth: "${config.modalWidth}rem" }}`);
  const imports = {
    message: "Button, Modal, Stack, Text, useToggle",
    form: "Button, FormField, Modal, Select, Stack, Text, useToggle",
    table: "Button, Modal, Stack, Table, Text, useToggle",
  }[config.modalContent];
  const body = {
    message: `        <Stack gap="3">
          <Text as="h2" id="modal-title">Load the styles once</Text>
          <Text>Import the stylesheet at your app's entry point or root layout.</Text>
          <Button onClick={off}>Got it</Button>
        </Stack>`,
    form: `        {/* method="dialog": submitting the form closes the modal */}
        <Stack as="form" method="dialog" gap="3">
          <Text as="h2" id="modal-title">Install</Text>
          <FormField label="Package manager">
            <Select name="pm">
              <option>pnpm</option>
              <option>npm</option>
            </Select>
          </FormField>
          <Button type="submit">Done</Button>
        </Stack>`,
    table: `        <Stack gap="3">
          <Text as="h2" id="modal-title">Releases</Text>
${tableCode({ ...config, tableCaption: false }, "          ")}
          <Button onClick={off}>Close</Button>
        </Stack>`,
  }[config.modalContent];
  const data =
    config.modalContent === "table" ? `\nconst releases = [\n${releasesCode(config.tableRows)}\n];\n` : "";
  return `import { ${imports} } from "@luarakelly/intrinsic-ui";
${data}
export function Example() {
  const [open, { on, off }] = useToggle(false);

  return (
    <>
      <Button onClick={on}>Open the modal</Button>
      <Modal open={open} onClose={off}${extra} aria-labelledby="modal-title">
${body}
      </Modal>
    </>
  );
}`;
}

export function generateCode(config: Config): string {
  const labels = itemLabels(config);
  const gap = String(config.gap);

  if (config.kind === "tags") return tagsCode(config, gap);

  if (config.kind === "table") {
    return `import { Table } from "@luarakelly/intrinsic-ui";

const releases = [
${releasesCode(config.tableRows)}
];

export function Releases() {
  return (
${tableCode(config, "    ")}
  );
}`;
  }

  if (config.kind === "modal") return modalCode(config);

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
