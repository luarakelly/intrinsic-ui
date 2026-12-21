import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";

import { Modal } from "./Modal";

// jsdom has <dialog> but not showModal()/close(): stand in for them.
const proto = HTMLDialogElement.prototype as any;
const original = { showModal: proto.showModal, close: proto.close };
beforeAll(() => {
  proto.showModal = function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  proto.close = function (this: HTMLDialogElement) {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});
afterAll(() => {
  proto.showModal = original.showModal;
  proto.close = original.close;
});

describe("Modal", () => {
  it("shows any children in a dialog only while open", () => {
    const { container, rerender, getByRole } = render(
      <Modal open={false} onClose={() => {}} aria-label="Photo">
        <img src="/a.png" alt="A cat" />
      </Modal>,
    );
    const dialog = container.querySelector("dialog")!;
    expect(dialog.open).toBe(false);

    rerender(
      <Modal open onClose={() => {}} aria-label="Photo">
        <img src="/a.png" alt="A cat" />
      </Modal>,
    );
    expect(dialog.open).toBe(true);
    expect(getByRole("dialog", { name: "Photo" })).toBe(dialog);
    expect(getByRole("img", { name: "A cat" })).toBeTruthy();

    rerender(
      <Modal open={false} onClose={() => {}} aria-label="Photo">
        <img src="/a.png" alt="A cat" />
      </Modal>,
    );
    expect(dialog.open).toBe(false);
  });

  it("asks to close on Escape and leaves the decision to the parent", () => {
    const onClose = vi.fn();
    const { container } = render(<Modal open onClose={onClose}>Hi</Modal>);
    const dialog = container.querySelector("dialog")!;
    const cancel = new Event("cancel", { cancelable: true });
    dialog.dispatchEvent(cancel);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(cancel.defaultPrevented).toBe(true);
    expect(dialog.open).toBe(true);
  });

  it("closes on a backdrop click, not on a click inside", () => {
    const onClose = vi.fn();
    const { container, getByText } = render(
      <Modal open onClose={onClose}>
        <p>Inside</p>
      </Modal>,
    );
    fireEvent.click(getByText("Inside"));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.click(container.querySelector("dialog")!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("can ignore the backdrop and Escape", () => {
    const onClose = vi.fn();
    const { container } = render(
      <Modal open onClose={onClose} closeOnBackdrop={false} closeOnEscape={false}>
        Hi
      </Modal>,
    );
    const dialog = container.querySelector("dialog")!;
    fireEvent.click(dialog);
    dialog.dispatchEvent(new Event("cancel", { cancelable: true }));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("reports a close from a form with method=dialog", () => {
    const onClose = vi.fn();
    const { container } = render(<Modal open onClose={onClose}>Hi</Modal>);
    container.querySelector("dialog")!.close();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("leaves its look to CSS, so the user's classes win", () => {
    const { container } = render(
      <Modal open={false} onClose={() => {}} className="my-modal">
        Hi
      </Modal>,
    );
    const dialog = container.querySelector("dialog")!;
    expect(dialog.className).toBe("modal my-modal");
    expect(dialog.getAttribute("style")).toBeNull();
  });
});
