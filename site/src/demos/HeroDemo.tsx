import { Button, Hero, Stack, Text } from "@luarakelly/intrinsic-ui";

// Hero: an auto-fit grid (columns at least 14rem here), items centred
// vertically. Two columns side by side, or stacked when narrow.
export default function HeroDemo() {
  return (
    <Hero minColumnWidth="14rem" gap="5">
      <Stack gap="3">
        <Text as="h2" className="text-2xl font-bold">Build once, fit everywhere</Text>
        <Text as="p" className="muted">Layouts that adapt to their container, not the viewport.</Text>
        <Stack direction="row" gap="2">
          <Button className="btn btn-primary">Get started</Button>
          <Button className="btn">GitHub</Button>
        </Stack>
      </Stack>
      <div className="box" style={{ minHeight: "8rem", display: "grid", placeItems: "center" }}>
        Illustration
      </div>
    </Hero>
  );
}
