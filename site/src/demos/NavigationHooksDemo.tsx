import { Stack, Text, useInstallPWA, useReturn } from "@luarakelly/intrinsic-ui";

// useReturn: back to the docs page you came from, or to Getting started if you opened this one directly.
// useInstallPWA: this docs site is not installable, so it reports how a browser would install it.
export default function NavigationHooksDemo() {
  const back = useReturn({ fallback: "/intrinsic-ui/getting-started" });
  const { status } = useInstallPWA();

  return (
    <Stack gap="2">
      <a className="btn" href={back.href} onClick={back.onClick} style={{ alignSelf: "flex-start" }}>
        ← Back
      </a>
      <Text className="muted">Install status in this browser: <strong>{status}</strong></Text>
    </Stack>
  );
}
