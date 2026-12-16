import { Button, Dropdown, Stack } from "@luarakelly/intrinsic-ui";

// Click to open; closes on click outside or Escape.
export default function DropdownDemo() {
  return (
    <Stack direction="row" justify="space-between" gap="3">
      <Dropdown
        trigger={<Button className="btn">Options ▾</Button>}
        content={
          <Stack className="menu" gap="0">
            <button type="button">Edit</button>
            <button type="button">Duplicate</button>
            <button type="button">Archive</button>
          </Stack>
        }
        minWidth="10rem"
      />
      <Dropdown
        align="right"
        trigger={<Button className="btn">Aligned right ▾</Button>}
        content={
          <Stack className="menu" gap="0">
            <button type="button">Profile</button>
            <button type="button">Sign out</button>
          </Stack>
        }
      />
    </Stack>
  );
}
