import { Aside, Stack, Text } from "@luarakelly/intrinsic-ui";

// The "sidebar" pattern: the aside wants 12rem; the content grows 999x
// faster and never gets narrower than 60% of the row. When both can't
// fit side by side, the row wraps and the aside sits on top.
export default function SidebarLayout() {
  return (
    <Stack direction="row" gap="4">
      <Aside basis="12rem" grow={1} className="pg-sidebar">
        <Text as="strong">Filters</Text>
        <Text className="muted">Sidebar content</Text>
      </Aside>

      <Stack as="main" basis="0" grow={999} minWidth="60%" className="pg-main">
        <Text as="h3">Main content</Text>
        <Text as="p" className="muted">
          Drag the frame narrower: the sidebar moves above the content when
          the content would drop below 60% of the width.
        </Text>
      </Stack>
    </Stack>
  );
}
