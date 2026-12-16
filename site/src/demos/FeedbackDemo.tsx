import {
  Empty, ErrorState, Loader, ProgressBar, Stack, Success, Toast,
} from "@luarakelly/intrinsic-ui";

// Feedback primitives read theme variables your app defines:
// --accent, --danger, --border, --foreground, --surface-solid, ...
export default function FeedbackDemo() {
  return (
    <Stack gap="3">
      <Stack direction="row" align="center" gap="2">
        <Loader size="18px" />
        <span className="muted">Loading…</span>
      </Stack>
      <ProgressBar value={64} aria-label="Upload progress" />
      <Success>Saved. Your changes are live.</Success>
      <ErrorState>Something went wrong. Try again.</ErrorState>
      <Toast>A toast message</Toast>
      <Empty>No results yet.</Empty>
    </Stack>
  );
}
