import { Stack, Text } from "@luarakelly/intrinsic-ui";

// Text picks the semantic element; sizing comes from your classes.
export default function TextDemo() {
  return (
    <Stack gap="2">
      <Text as="h3" className="text-xl font-bold">A heading (h3)</Text>
      <Text as="p">
        A paragraph. Long unbroken words wrap instead of overflowing:
        supercalifragilisticexpialidocious.
      </Text>
      <Text as="p" truncate className="muted">
        truncate: this single line is cut off with an ellipsis when it runs out of space in its container.
      </Text>
    </Stack>
  );
}
