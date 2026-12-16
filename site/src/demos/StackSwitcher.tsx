import { Stack } from "@luarakelly/intrinsic-ui";

// Equal columns that stack: each item wants 10rem and grows to share the
// row. When three no longer fit, they wrap, and still fill the width.
export default function StackSwitcher() {
  return (
    <Stack direction="row" gap="3">
      {["Plan", "Build", "Ship"].map((step) => (
        <Stack key={step} basis="10rem" grow={1} className="box">
          {step}
        </Stack>
      ))}
    </Stack>
  );
}
