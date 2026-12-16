import { Header, Navigation, Text } from "@luarakelly/intrinsic-ui";

// Header is a full-width Stack (<header>); Navigation a row Stack (<nav>).
// Both wrap, so the links drop under the brand when space runs out.
export default function NavigationDemo() {
  return (
    <Header direction="row" align="center" justify="space-between" gap="3">
      <Text as="strong">Acme</Text>
      <Navigation gap="4" aria-label="Example">
        <a href="#navigation">Docs</a>
        <a href="#navigation">Pricing</a>
        <a href="#navigation">Blog</a>
        <a href="#navigation">Contact</a>
      </Navigation>
    </Header>
  );
}
