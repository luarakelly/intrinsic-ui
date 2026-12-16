import { Button, Center, Left, Right, Stack, Text } from "@luarakelly/intrinsic-ui";

// Left keeps its size, Center takes the free space, Right keeps its size.
// The row wraps when it gets too narrow.
export default function Toolbar() {
  return (
    <Stack direction="row" gap="3" align="center">
      <Left gap="2">
        <Button className="btn">←</Button>
        <Text as="strong">Inbox</Text>
      </Left>
      <Center>
        <Text className="muted">12 unread</Text>
      </Center>
      <Right gap="2">
        <Button className="btn">Filter</Button>
        <Button className="btn btn-primary">Compose</Button>
      </Right>
    </Stack>
  );
}
