import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import * as React from "react";

import { MenuSheet } from "./MenuSheet";

function Header({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const header = React.useRef<HTMLElement>(null);
  return (
    <>
      <header ref={header}>
        <button type="button">Theme</button>
        <MenuSheet within={header} onOpenChange={onOpenChange}>
          <nav aria-label="Menu">
            <a href="#blog">Blog</a>
            <a href="#about">About</a>
          </nav>
        </MenuSheet>
      </header>
      <main>
        <button type="button">In the page</button>
      </main>
    </>
  );
}

function parts(utils: ReturnType<typeof render>) {
  const button = utils.container.querySelector<HTMLButtonElement>(".menu-button")!;
  const sheet = utils.container.querySelector<HTMLDivElement>(".menu-sheet")!;
  return { button, sheet };
}

describe("MenuSheet", () => {
  it("starts closed and inert, and the button opens and closes it", () => {
    const utils = render(<Header />);
    const { button, sheet } = parts(utils);

    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.getAttribute("aria-label")).toBe("Open menu");
    expect(button.getAttribute("aria-controls")).toBe(sheet.id);
    expect(sheet.hasAttribute("data-open")).toBe(false);
    expect(sheet.inert).toBe(true);

    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(button.getAttribute("aria-label")).toBe("Close menu");
    expect(sheet.hasAttribute("data-open")).toBe(true);
    expect(sheet.inert).toBe(false);

    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes on Escape and gives the focus back to the button", () => {
    const utils = render(<Header />);
    const { button } = parts(utils);
    fireEvent.click(button);
    utils.getByText("Blog").focus();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("closes on a press outside, but not inside the element it hangs from", () => {
    const utils = render(<Header />);
    const { button } = parts(utils);
    fireEvent.click(button);

    fireEvent.pointerDown(utils.getByText("Theme"));
    expect(button.getAttribute("aria-expanded")).toBe("true");

    fireEvent.pointerDown(utils.getByText("In the page"));
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes when the focus moves on into the page", () => {
    const utils = render(<Header />);
    const { button } = parts(utils);
    fireEvent.click(button);

    fireEvent.focusIn(utils.getByText("In the page"));
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes when a link in it is followed", () => {
    const onOpenChange = vi.fn();
    const utils = render(<Header onOpenChange={onOpenChange} />);
    const { button } = parts(utils);
    fireEvent.click(button);

    fireEvent.click(utils.getByText("About"));
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it("can be controlled, and gives the content a close function", () => {
    const onOpenChange = vi.fn();
    const utils = render(
      <MenuSheet open onOpenChange={onOpenChange} openLabel="Menu" closeLabel="Hide" closeIcon="x" closeOnNavigate={false}>
        {(close) => (
          <button type="button" onClick={close}>
            Done
          </button>
        )}
      </MenuSheet>,
    );
    const { button, sheet } = parts(utils);
    expect(button.getAttribute("aria-label")).toBe("Hide");
    expect(button.textContent).toBe("x");

    fireEvent.click(utils.getByText("Done"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    // still open: the parent holds the state
    expect(sheet.hasAttribute("data-open")).toBe(true);
  });

  it("passes classes and attributes on to the sheet and the button", () => {
    const utils = render(
      <MenuSheet className="md:hide" buttonClassName="md:hide" aria-label="Site menu" id="menu">
        <a href="#a">A</a>
      </MenuSheet>,
    );
    const { button, sheet } = parts(utils);
    expect(sheet.className).toBe("menu-sheet md:hide");
    expect(sheet.id).toBe("menu");
    expect(sheet.getAttribute("aria-label")).toBe("Site menu");
    expect(button.className).toBe("menu-button md:hide");
    expect(button.getAttribute("aria-controls")).toBe("menu");
  });
});
