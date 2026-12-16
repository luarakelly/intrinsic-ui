import { Container, Text } from "@luarakelly/intrinsic-ui";

// Container centres content and caps its width at a container token
// (sm = 40rem). Below that it is simply 100% wide, with inline padding.
export default function ContainerDemo() {
  return (
    <Container size="sm" paddingX="4" className="box">
      <Text as="p">
        I am at most <code>var(--container-sm)</code> wide and always centred.
      </Text>
    </Container>
  );
}
