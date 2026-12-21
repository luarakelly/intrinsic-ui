import { Button, Modal, Stack, Text, useToggle } from "@luarakelly/intrinsic-ui";

// Pass anything as children. Escape, a click on the backdrop or the button closes it.
export default function ModalDemo() {
  const [open, { on, off }] = useToggle(false);

  return (
    <>
      <Button className="btn" onClick={on}>
        Show the styles import
      </Button>

      <Modal open={open} onClose={off} aria-labelledby="modal-demo-title">
        <Stack gap="3">
          <Text as="h2" id="modal-demo-title" className="text-xl">Load the styles once</Text>
          <Text>Import the stylesheet at your app's entry point or root layout:</Text>
          <pre>
            <code>import "@luarakelly/intrinsic-ui/styles.css";</code>
          </pre>
          <Stack direction="row" justify="flex-end">
            <Button className="btn btn-primary" onClick={off}>
              Got it
            </Button>
          </Stack>
        </Stack>
      </Modal>
    </>
  );
}
