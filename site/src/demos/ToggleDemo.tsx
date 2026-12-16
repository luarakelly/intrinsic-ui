import { Button, Stack, Success, useToggle } from "@luarakelly/intrinsic-ui";

export default function ToggleDemo() {
  const [open, { toggle }] = useToggle(false);

  return (
    <Stack gap="3" align="flex-start">
      <Button className="btn" onClick={toggle} aria-expanded={open}>
        {open ? "Hide" : "Show"} details
      </Button>
      {open && <Success>Here are the details.</Success>}
    </Stack>
  );
}
