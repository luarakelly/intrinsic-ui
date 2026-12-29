import { useRef } from "react";
import { MenuSheet, Stack, Text } from "@luarakelly/intrinsic-ui";

// The sheet hangs from the header, across its width. Escape, a press outside or a link closes it.
export default function MenuSheetDemo() {
  const header = useRef<HTMLElement>(null);

  return (
    <Stack gap="0" style={{ minHeight: "16rem" }}>
      <Stack
        as="header"
        ref={header}
        direction="row"
        align="center"
        justify="space-between"
        className="border rounded-md p-3"
        style={{ position: "relative" }}
      >
        <Text as="strong">My site</Text>
        <MenuSheet within={header} className="border rounded-md">
          <Stack as="nav" aria-label="Menu" gap="0" className="p-3">
            <a href="#blog">Blog</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
          </Stack>
        </MenuSheet>
      </Stack>
      <Text className="p-3">The page goes on under the header.</Text>
    </Stack>
  );
}
