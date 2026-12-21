import { Aside, Stack, Text } from "@luarakelly/intrinsic-ui";

// Scroll inside the box: the aside stays in view. sticky="0" sticks to the top of the
// scroll container; plain `sticky` would sit under a sticky Header.
export default function StickyDemo() {
  return (
    <div style={{ height: "16rem", overflow: "auto" }} className="card">
      <Stack direction="row" gap="4" align="flex-start">
        <Aside sticky="0" basis="9rem" grow={1} className="box">
          <Text as="strong">Sticky aside</Text>
          <Text className="muted">sticky="0"</Text>
        </Aside>
        <Stack basis="0" grow={999} minWidth="60%" gap="3">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="box">Paragraph {i + 1}: scroll the box.</div>
          ))}
        </Stack>
      </Stack>
    </div>
  );
}
