import { Card, Collection, Text } from "@luarakelly/intrinsic-ui";

const cards = ["Intrinsic", "Composable", "Headless", "Accessible", "Tiny", "Typed"];

// Columns are at least 12rem wide and share the rest of the space.
// Fewer fit? The grid drops a column. No breakpoints involved.
export default function CardGrid() {
  return (
    <Collection minColumnWidth="12rem" gap="3">
      {cards.map((title) => (
        <Card key={title} className="card" gap="1">
          <Text as="h3">{title}</Text>
          <Text as="p" className="muted">Resize the frame to see me reflow.</Text>
        </Card>
      ))}
    </Collection>
  );
}
