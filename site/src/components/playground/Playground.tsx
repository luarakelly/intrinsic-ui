import * as React from "react";
import {
  Aside, Button, FormField, Grid, List, Modal, Select, Stack, Table, Tag, Text, useToggle,
  type TableColumn,
} from "@luarakelly/intrinsic-ui";

import {
  DEFAULTS, RECIPES, RELEASES, TAG_LABELS, fromHash, generateCode, itemLabels, toHash,
  type Align, type Config, type Direction, type Justify, type Kind, type ModalContent,
} from "./config";

/* ─── Small controls ─────────────────────────────────── */

function Segmented<T extends string>({
  label, value, options, onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <Stack gap="1" className="pg-control">
      <span className="pg-label">{label}</span>
      <div className="segmented" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </Stack>
  );
}

function Range({
  label, value, min, max, step = 1, format, onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
}) {
  const id = React.useId();
  return (
    <Stack gap="1" className="pg-control">
      <Stack direction="row" justify="space-between" align="baseline" gap="2">
        <label htmlFor={id} className="pg-label">{label}</label>
        <output htmlFor={id}>{format(value)}</output>
      </Stack>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </Stack>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="pg-control" style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

/* ─── Preview ────────────────────────────────────────── */

type Release = (typeof RELEASES)[number];

function ReleasesTable({ config, caption }: { config: Config; caption: boolean }) {
  const sortable = config.tableSortable;
  const columns: TableColumn<Release>[] = [
    { key: "version", header: "Version", rowHeader: true, sortable },
    {
      key: "date",
      header: "Date",
      sortable,
      render: (r) => <time dateTime={r.date} style={{ whiteSpace: "nowrap" }}>{r.date}</time>,
    },
    { key: "commits", header: "Commits", align: "end", sortable },
    { key: "changes", header: "Changes" },
  ];
  return (
    <Table
      caption={caption ? "Releases" : undefined}
      rows={RELEASES.slice(0, config.tableRows)}
      rowKey="version"
      columns={columns}
      empty="No releases"
    />
  );
}

function TagsPreview({ config }: { config: Config }) {
  const tags = TAG_LABELS.slice(0, config.count);
  const gap = String(config.gap) as "0";
  const [active, setActive] = React.useState<string[]>([]);
  const toggle = (tag: string) =>
    setActive((a) => (a.includes(tag) ? a.filter((t) => t !== tag) : [...a, tag]));

  if (!config.chips) {
    return (
      <List direction="row" gap={gap}>
        {tags.map((tag) => <Tag as="li" key={tag}>{tag}</Tag>)}
      </List>
    );
  }
  return (
    <Stack direction="row" gap={gap} role="group" aria-label="Filter">
      {tags.map((tag) => (
        <Tag as="button" key={tag} aria-pressed={active.includes(tag)} onClick={() => toggle(tag)}>
          {tag}
        </Tag>
      ))}
    </Stack>
  );
}

function ModalPreview({ config }: { config: Config }) {
  const [open, { on, off }] = useToggle(false);
  const titleId = React.useId();

  const body = {
    message: (
      <Stack gap="3">
        <Text as="h2" id={titleId} className="text-xl">Load the styles once</Text>
        <Text>Import the stylesheet at your app's entry point or root layout.</Text>
        <Button className="btn btn-primary" onClick={off}>Got it</Button>
      </Stack>
    ),
    form: (
      <Stack as="form" method="dialog" gap="3">
        <Text as="h2" id={titleId} className="text-xl">Install</Text>
        <FormField label="Package manager">
          <Select className="field" name="pm">
            <option>pnpm</option>
            <option>npm</option>
          </Select>
        </FormField>
        <Button type="submit" className="btn btn-primary">Done</Button>
      </Stack>
    ),
    table: (
      <Stack gap="3">
        <Text as="h2" id={titleId} className="text-xl">Releases</Text>
        <ReleasesTable config={config} caption={false} />
        <Button className="btn" onClick={off}>Close</Button>
      </Stack>
    ),
  }[config.modalContent];

  return (
    <Stack gap="2" align="flex-start">
      <Button className="btn btn-primary" onClick={on}>Open the modal</Button>
      <Text className="muted">It opens over the whole page, not just this frame.</Text>
      <Modal
        open={open}
        onClose={off}
        closeOnBackdrop={config.modalBackdrop}
        style={config.modalWidth === 40 ? undefined : { maxWidth: `${config.modalWidth}rem` }}
        aria-labelledby={titleId}
      >
        {body}
      </Modal>
    </Stack>
  );
}

function Preview({ config }: { config: Config }) {
  const labels = itemLabels(config);
  const gap = String(config.gap) as "0";

  if (config.kind === "tags") return <TagsPreview config={config} />;
  if (config.kind === "table") return <ReleasesTable config={config} caption={config.tableCaption} />;
  if (config.kind === "modal") return <ModalPreview config={config} />;

  if (config.kind === "grid") {
    return (
      <Grid minColumnWidth={`${config.minColumnWidth}rem`} gap={gap}>
        {labels.map((label) => <div key={label} className="box">{label}</div>)}
      </Grid>
    );
  }

  if (config.kind === "sidebar") {
    const layout = (
      <Stack direction="row" gap={gap} align={config.sidebarSticky ? "flex-start" : undefined}>
        {/* in the preview the box scrolls, not the page, so stick to its top */}
        <Aside sticky={config.sidebarSticky ? "0" : undefined} basis={`${config.sidebarWidth}rem`} grow={1} className="pg-sidebar">
          <Text as="strong">Sidebar</Text>
          <Text className="muted">basis {config.sidebarWidth}rem{config.sidebarSticky ? " · sticky" : ""}</Text>
        </Aside>
        <Stack as="main" basis="0" grow={999} minWidth={`${config.contentMin}%`} className="pg-main">
          <Text as="strong">Main content</Text>
          <Text className="muted">
            Never narrower than {config.contentMin}% of the row. Make the frame narrower to see the
            sidebar move on top.
          </Text>
          {config.sidebarSticky &&
            Array.from({ length: 8 }, (_, i) => (
              <Text key={i} className="muted">Scroll the preview: the sidebar stays in view ({i + 1}).</Text>
            ))}
        </Stack>
      </Stack>
    );
    return config.sidebarSticky ? <div style={{ maxHeight: "18rem", overflow: "auto" }}>{layout}</div> : layout;
  }

  return (
    <Stack
      direction={config.direction}
      gap={gap}
      wrap={config.wrap ? "wrap" : "nowrap"}
      align={config.align}
      justify={config.justify}
      style={{ minHeight: config.direction === "row" ? undefined : "100%" }}
    >
      {labels.map((label) => (
        <Stack
          key={label}
          basis={config.itemBasis > 0 ? `${config.itemBasis}rem` : undefined}
          grow={config.itemGrow ? 1 : undefined}
          className="box"
        >
          {label}
        </Stack>
      ))}
    </Stack>
  );
}

/* ─── Resizable frame ────────────────────────────────── */

const PRESETS = [
  { label: "Phone", width: 360 },
  { label: "Tablet", width: 768 },
  { label: "Laptop", width: 1100 },
];

function Frame({ children }: { children: React.ReactNode }) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState<number | null>(null);
  const [measured, setMeasured] = React.useState(0);
  const [max, setMax] = React.useState(1200);

  React.useEffect(() => {
    const frame = frameRef.current!;
    const observer = new ResizeObserver(() => {
      setMeasured(Math.round(frame.getBoundingClientRect().width));
      const stage = frame.parentElement!;
      setMax(Math.max(240, stage.clientWidth - parseFloat(getComputedStyle(stage).paddingLeft) * 2));
    });
    observer.observe(frame);
    observer.observe(frame.parentElement!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="example pg-preview">
      <div className="example-stage">
        <div ref={frameRef} className="example-frame" style={{ width: width ? `${Math.min(width, max)}px` : "100%" }}>
          {children}
        </div>
      </div>
      <Stack direction="row" align="center" gap="3" className="example-bar">
        <div className="segmented" role="group" aria-label="Preset widths">
          {PRESETS.map((preset) => (
            <button key={preset.label} type="button" aria-pressed={width === preset.width} onClick={() => setWidth(preset.width)}>
              {preset.label}
            </button>
          ))}
          <button type="button" aria-pressed={width === null} onClick={() => setWidth(null)}>Full</button>
        </div>
        <input
          type="range"
          min={240}
          max={Math.round(max)}
          value={measured || max}
          onChange={(e) => setWidth(Number(e.target.value))}
          aria-label="Container width"
        />
        <output>{measured}px</output>
      </Stack>
    </div>
  );
}

/* ─── Playground ─────────────────────────────────────── */

export default function Playground() {
  const [config, setConfig] = React.useState<Config>(DEFAULTS);
  const [copied, setCopied] = React.useState<"code" | "link" | null>(null);

  // load a shared layout from the URL, then keep the URL in sync
  React.useEffect(() => {
    if (window.location.hash) setConfig(fromHash(window.location.hash));
  }, []);
  React.useEffect(() => {
    const hash = toHash(config);
    history.replaceState(null, "", hash ? `#${hash}` : window.location.pathname);
  }, [config]);

  const set = <K extends keyof Config>(key: K) => (value: Config[K]) =>
    setConfig((current) => ({ ...current, [key]: value }));

  const code = generateCode(config);

  const copy = async (what: "code" | "link") => {
    await navigator.clipboard.writeText(what === "code" ? code : window.location.href);
    setCopied(what);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <Stack direction="row" gap="5" align="flex-start">
      {/* Controls: the sidebar pattern again (see the docs) */}
      <Aside basis="17rem" grow={1} gap="5" className="pg-controls" aria-label="Layout controls">
        <Stack gap="2">
          <span className="pg-label">Start from a recipe</span>
          <select
            className="field"
            value=""
            onChange={(e) => {
              const recipe = RECIPES.find((r) => r.name === e.target.value);
              if (recipe) setConfig({ ...DEFAULTS, ...recipe.config });
            }}
            aria-label="Recipe"
          >
            <option value="" disabled>Choose a recipe…</option>
            {RECIPES.map((recipe) => (
              <option key={recipe.name} value={recipe.name}>{recipe.name}: {recipe.hint}</option>
            ))}
          </select>
        </Stack>

        <Segmented<Kind>
          label="Layout"
          value={config.kind}
          onChange={set("kind")}
          options={[
            { value: "stack", label: "Stack" },
            { value: "grid", label: "Grid" },
            { value: "sidebar", label: "Sidebar" },
            { value: "tags", label: "Tags" },
            { value: "table", label: "Table" },
            { value: "modal", label: "Modal" },
          ]}
        />

        {(config.kind === "stack" || config.kind === "grid" || config.kind === "sidebar" || config.kind === "tags") && (
          <Range label="gap" value={config.gap} min={0} max={9} format={(v) => `"${v}"`} onChange={set("gap")} />
        )}

        {(config.kind === "stack" || config.kind === "grid" || config.kind === "tags") && (
          <Range label="Items" value={config.count} min={1} max={12} format={String} onChange={set("count")} />
        )}
        {(config.kind === "stack" || config.kind === "grid") && (
          <Check label="Varied content lengths" checked={config.varied} onChange={set("varied")} />
        )}

        {config.kind === "tags" && (
          <Check label="Filter chips (buttons)" checked={config.chips} onChange={set("chips")} />
        )}

        {(config.kind === "table" || (config.kind === "modal" && config.modalContent === "table")) && (
          <>
            <Range label="Rows" value={config.tableRows} min={0} max={RELEASES.length} format={String} onChange={set("tableRows")} />
            <Check label="Sortable columns" checked={config.tableSortable} onChange={set("tableSortable")} />
          </>
        )}
        {config.kind === "table" && (
          <Check label="Caption" checked={config.tableCaption} onChange={set("tableCaption")} />
        )}

        {config.kind === "modal" && (
          <>
            <Segmented<ModalContent>
              label="Content"
              value={config.modalContent}
              onChange={set("modalContent")}
              options={[
                { value: "message", label: "Message" },
                { value: "form", label: "Form" },
                { value: "table", label: "Table" },
              ]}
            />
            <Range label="Max width" value={config.modalWidth} min={16} max={40} format={(v) => `${v}rem`} onChange={set("modalWidth")} />
            <Check label="Backdrop click closes it" checked={config.modalBackdrop} onChange={set("modalBackdrop")} />
          </>
        )}

        {config.kind === "grid" && (
          <Range
            label="minColumnWidth"
            value={config.minColumnWidth}
            min={4}
            max={30}
            format={(v) => `${v}rem`}
            onChange={set("minColumnWidth")}
          />
        )}

        {config.kind === "sidebar" && (
          <>
            <Range label="Sidebar basis" value={config.sidebarWidth} min={6} max={24} format={(v) => `${v}rem`} onChange={set("sidebarWidth")} />
            <Range label="Content min width" value={config.contentMin} min={20} max={90} step={5} format={(v) => `${v}%`} onChange={set("contentMin")} />
            <Check label="Sticky sidebar" checked={config.sidebarSticky} onChange={set("sidebarSticky")} />
          </>
        )}

        {config.kind === "stack" && (
          <>
            <Segmented<Direction>
              label="direction"
              value={config.direction}
              onChange={set("direction")}
              options={[{ value: "row", label: "row" }, { value: "column", label: "column" }]}
            />
            <Segmented<Align>
              label="align"
              value={config.align}
              onChange={set("align")}
              options={[
                { value: "stretch", label: "stretch" },
                { value: "flex-start", label: "start" },
                { value: "center", label: "center" },
                { value: "flex-end", label: "end" },
              ]}
            />
            <Segmented<Justify>
              label="justify"
              value={config.justify}
              onChange={set("justify")}
              options={[
                { value: "flex-start", label: "start" },
                { value: "center", label: "center" },
                { value: "flex-end", label: "end" },
                { value: "space-between", label: "between" },
              ]}
            />
            <Check label="wrap" checked={config.wrap} onChange={set("wrap")} />
            <Range
              label="Item basis"
              value={config.itemBasis}
              min={0}
              max={20}
              format={(v) => (v === 0 ? "natural" : `${v}rem`)}
              onChange={set("itemBasis")}
            />
            <Check label="Items grow to fill" checked={config.itemGrow} onChange={set("itemGrow")} />
          </>
        )}

        <Button className="btn" onClick={() => setConfig(DEFAULTS)}>Reset</Button>
      </Aside>

      <Stack as="section" basis="0" grow={999} minWidth="min(100%, 30rem)" gap="4" aria-label="Preview and code">
        <Frame>
          <Preview config={config} />
        </Frame>

        <div className="pg-code">
          <pre><code>{code}</code></pre>
          <Stack direction="row" gap="2" className="copy">
            <Button className="btn" onClick={() => copy("link")}>{copied === "link" ? "Link copied" : "Copy link"}</Button>
            <Button className="btn btn-primary" onClick={() => copy("code")}>{copied === "code" ? "Copied" : "Copy code"}</Button>
          </Stack>
        </div>
      </Stack>
    </Stack>
  );
}
