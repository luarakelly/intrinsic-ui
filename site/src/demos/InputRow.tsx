import { Button, Input, Stack } from "@luarakelly/intrinsic-ui";

// The input grows; the button keeps its natural width. When there is no
// room for both, the button wraps under the input.
export default function InputRow() {
  return (
    <Stack as="form" direction="row" gap="2" onSubmit={(e: { preventDefault(): void }) => e.preventDefault()}>
      <Stack basis="14rem" grow={1}>
        <Input className="field" type="email" placeholder="you@example.com" aria-label="Email" />
      </Stack>
      <Button type="submit" className="btn btn-primary">Subscribe</Button>
    </Stack>
  );
}
