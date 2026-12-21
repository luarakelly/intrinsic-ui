import { describe, expect, it } from "vitest";
import { render, renderHook } from "@testing-library/react";
import { createRef } from "react";

import { Stack } from "./primitives/layout/Stack";
import { Aside } from "./semantic-wrappers/Aside";
import { Header } from "./semantic-wrappers/Header";
import { useElementSize } from "./patterns/hooks/useElementSize";
import { useHideOnScroll } from "./patterns/hooks/useHideOnScroll";

describe("sticky", () => {
  it("adds the sticky class, and an offset as a CSS variable", () => {
    const { container } = render(
      <>
        <Stack sticky className="mine">a</Stack>
        <Aside sticky="2rem">b</Aside>
        <Stack>c</Stack>
      </>,
    );
    const [a, b, c] = [...container.children] as HTMLElement[];
    expect(a.className).toBe("flex stack is-sticky mine");
    expect(a.style.getPropertyValue("--sticky-offset")).toBe("");
    expect(b.tagName).toBe("ASIDE");
    expect(b.style.getPropertyValue("--sticky-offset")).toBe("2rem");
    expect(c.className).toBe("flex stack");
  });

  it("a sticky Header sticks at 0 and publishes --sticky-top", () => {
    const ref = createRef<HTMLElement>();
    const { unmount } = render(<Header sticky hideOnScroll ref={ref}>h</Header>);
    expect(ref.current?.tagName).toBe("HEADER");
    expect(ref.current?.className).toBe("flex stack is-sticky hides-on-scroll");
    expect(ref.current?.style.getPropertyValue("--sticky-offset")).toBe("0px");
    expect(ref.current?.getAttribute("data-hidden")).toBe("false");
    expect(document.documentElement.style.getPropertyValue("--sticky-top")).toBe("0px"); // jsdom has no layout
    unmount();
    expect(document.documentElement.style.getPropertyValue("--sticky-top")).toBe("");
  });
});

describe("useElementSize / useHideOnScroll", () => {
  it("start from zero and visible", () => {
    const ref = createRef<HTMLDivElement>();
    expect(renderHook(() => useElementSize(ref)).result.current).toEqual({ width: 0, height: 0 });
    expect(renderHook(() => useHideOnScroll()).result.current).toBe(false);
  });
});
