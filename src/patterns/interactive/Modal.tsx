import * as React from "react";

export type ModalProps = Omit<
  React.DialogHTMLAttributes<HTMLDialogElement>,
  "open" | "onClose" | "onCancel"
> & {
  /** Whether the modal is showing. */
  open: boolean;
  /** Called when the user asks to close it: Escape, a click on the backdrop, or a form with method="dialog". */
  onClose: () => void;
  /** Close on a click on the backdrop. Default true. */
  closeOnBackdrop?: boolean;
  /** Close on Escape. Default true. */
  closeOnEscape?: boolean;
  /** Anything: a form, an image, a card, a whole page. */
  children?: React.ReactNode;
};

/**
 * A modal overlay that shows whatever you pass as children, on top of the page.
 *
 * Built on the native <dialog> opened with showModal(), so the browser does the hard parts: it sits
 * on the top layer (no z-index or portal needed), moves focus inside, makes the page behind it
 * inert (Tab never reaches it), and gives focus back to the element that opened it. Escape and a
 * click on the backdrop call `onClose`; you own the `open` state.
 *
 * Its default look (centred box, backdrop, the page not scrolling behind it) comes from
 * `dialog:where(.modal)` in the styles, so any class of yours wins. Give it a name for screen readers with
 * `aria-label` or `aria-labelledby`.
 *
 * @example
 * const [open, { on, off }] = useToggle(false);
 * <Button onClick={on}>Show</Button>
 * <Modal open={open} onClose={off} aria-labelledby="modal-title">
 *   <Text as="h2" id="modal-title">Hello</Text>
 *   <Button onClick={off}>Close</Button>
 * </Modal>
 */
export function Modal({
  open,
  onClose,
  closeOnBackdrop = true,
  closeOnEscape = true,
  className,
  children,
  onClick,
  ...props
}: ModalProps) {
  const ref = React.useRef<HTMLDialogElement>(null);

  // Keep the dialog in step with `open`.
  React.useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    } else if (!open && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [open]);

  // Close it if it unmounts while open, so the page is never left inert.
  React.useEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open && typeof dialog.close === "function") dialog.close();
    };
  }, []);

  // Escape fires "cancel". The browser would close the dialog by itself; stop that and let the
  // parent decide, so `open` stays the source of truth.
  React.useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    function onCancel(event: Event) {
      event.preventDefault();
      if (closeOnEscape) onClose();
    }
    // A <form method="dialog"> inside closes the dialog: report it.
    function onNativeClose() {
      if (open) onClose();
    }

    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onNativeClose);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onNativeClose);
    };
  }, [open, onClose, closeOnEscape]);

  function handleClick(event: React.MouseEvent<HTMLDialogElement>) {
    onClick?.(event);
    // A click on the backdrop lands on the <dialog> itself; clicks on the content land on the
    // inner box (which fills the dialog), so they never close it.
    if (closeOnBackdrop && event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      {...props}
      ref={ref}
      className={["modal", className].filter(Boolean).join(" ")}
      onClick={handleClick}
    >
      <div className="modal-content">{children}</div>
    </dialog>
  );
}
