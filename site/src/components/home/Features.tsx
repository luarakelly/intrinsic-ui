import { Card, Collection, Stack, Text } from "@luarakelly/intrinsic-ui";

// Rendered from a .tsx file (not inline in index.astro): Astro hands children
// to React components as one pre-rendered block, and Collection needs to see
// each card as its own child to wrap it in an <li>.

const icon = {
  wrap: "M4 6h6v5H4zM14 6h6v5h-6zM4 15h6v4H4z",
  headless: "M5 5h14v14H5zM9 9h6v6H9z",
  fluid: "M4 16c3 0 3-8 8-8s5 8 8 8",
  layers: "M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",
  semantic: "M8 7l-4 5 4 5M16 7l4 5-4 5M13 5l-2 14",
  typed: "M5 6h14M12 6v12M8 18h8",
};

const features = [
  {
    icon: icon.wrap,
    title: "No breakpoints",
    text: "Layouts respond to the space they get, not the screen size, so a component works the same in a sidebar, a modal or a page.",
  },
  {
    icon: icon.headless,
    title: "Headless",
    text: "Structure and spacing only. Colours, fonts and look stay in your app.",
  },
  {
    icon: icon.fluid,
    title: "Fluid tokens",
    text: "Spacing and type scale smoothly with clamp(), with no jumps between sizes.",
  },
  {
    icon: icon.layers,
    title: "Layered",
    text: "Tokens → primitives → wrappers → patterns. Each layer only uses the one below.",
  },
  {
    icon: icon.semantic,
    title: "Semantic HTML",
    text: "<section>, a real <ul>, an <ol> for steps: accessible by default.",
  },
  {
    icon: icon.typed,
    title: "Typed and small",
    text: "TypeScript first, React 18 and 19, ESM, no runtime dependencies.",
  },
];

export default function Features() {
  return (
    <Collection minColumnWidth="min(100%, 18rem)" gap="4">
      {features.map((feature) => (
        <Card key={feature.title} className="feature" gap="3" fullHeight>
          <span className="feature-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={feature.icon} />
            </svg>
          </span>
          <Stack gap="1">
            <Text as="h3">{feature.title}</Text>
            <Text as="p" className="muted">{feature.text}</Text>
          </Stack>
        </Card>
      ))}
    </Collection>
  );
}
