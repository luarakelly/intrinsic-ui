import { useState } from "react";
import { List, Stack, Tag, Text } from "@luarakelly/intrinsic-ui";

// The package's keywords as tags, and the layers as filter chips.
const keywords = ["react", "headless", "layout", "primitives", "intrinsic-layout", "responsive", "design-tokens"];

const layers = {
  Primitives: ["Stack", "Flex", "Grid", "Container", "Text", "Tag", "Button", "Image"],
  "Semantic wrappers": ["Header", "Footer", "Section", "Article", "Aside", "Card", "List"],
  Patterns: ["Dropdown", "Modal", "Pagination", "TableOfContents", "Table"],
};
type Layer = keyof typeof layers;

export default function TagDemo() {
  const [layer, setLayer] = useState<Layer>("Primitives");

  return (
    <Stack gap="4">
      <List direction="row" gap="2" aria-label="Keywords">
        {keywords.map((k) => (
          <Tag as="li" key={k}>{k}</Tag>
        ))}
      </List>

      <Stack direction="row" gap="2" role="group" aria-label="Layer">
        {(Object.keys(layers) as Layer[]).map((name) => (
          <Tag as="button" key={name} aria-pressed={name === layer} onClick={() => setLayer(name)}>
            {name}
          </Tag>
        ))}
      </Stack>
      <Text>{layers[layer].join(", ")}</Text>
    </Stack>
  );
}
