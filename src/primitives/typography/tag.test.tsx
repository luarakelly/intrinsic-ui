import { describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";

import { Tag } from "./Tag";

describe("Tag", () => {
  it("is a span by default, with its look left to CSS", () => {
    const { container } = render(<Tag className="my-tag">React</Tag>);
    const tag = container.firstElementChild!;
    expect(tag.tagName).toBe("SPAN");
    expect(tag.className).toBe("tag my-tag");
    expect(tag.getAttribute("style")).toBeNull();
  });

  it("renders as a list item or a link, passing attributes through", () => {
    const { container, rerender } = render(<ul><Tag as="li">Astro</Tag></ul>);
    expect(container.querySelector("li.tag")!.textContent).toBe("Astro");

    rerender(<Tag as="a" href="/blog?tag=astro">Astro</Tag>);
    expect(container.querySelector("a.tag")!.getAttribute("href")).toBe("/blog?tag=astro");
  });

  it("as a button is a filter chip: type=button and aria-pressed", () => {
    const onClick = vi.fn();
    const { getByRole } = render(
      <Tag as="button" aria-pressed onClick={onClick}>Shipped</Tag>,
    );
    const chip = getByRole("button", { name: "Shipped", pressed: true });
    expect(chip.getAttribute("type")).toBe("button");
    fireEvent.click(chip);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps a type you pass", () => {
    const { getByRole } = render(<Tag as="button" type="submit">Go</Tag>);
    expect(getByRole("button").getAttribute("type")).toBe("submit");
  });
});
