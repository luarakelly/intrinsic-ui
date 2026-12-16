import { Button, Stack } from "@luarakelly/intrinsic-ui";

export default function ButtonDemo() {
  return (
    <Stack gap="3">
      <Stack direction="row" gap="2">
        <Button className="btn btn-primary">Save</Button>
        <Button className="btn" disabled>Disabled</Button>
        {/* as="a" renders a link with the same look */}
        <Button as="a" href="#button" className="btn">I am a link</Button>
      </Stack>
      <Button className="btn" fullWidth>fullWidth</Button>
    </Stack>
  );
}
