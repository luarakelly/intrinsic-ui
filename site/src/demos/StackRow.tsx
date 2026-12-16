import { Stack } from "@luarakelly/intrinsic-ui";

const tags = ["react", "layout", "css", "headless", "flexbox", "grid", "tokens", "a11y"];

// A row Stack wraps by default: items flow onto the next line when
// they run out of room, instead of overflowing.
export default function StackRow() {
  return (
    <Stack direction="row" gap="2">
      {tags.map((tag) => (
        <span key={tag} className="tag">#{tag}</span>
      ))}
    </Stack>
  );
}
