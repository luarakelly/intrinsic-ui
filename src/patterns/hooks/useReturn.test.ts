import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";

import { useReturn } from "./useReturn";

const click = (over: Partial<{ button: number; ctrlKey: boolean }> = {}) => ({
  defaultPrevented: false, button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false,
  preventDefault: vi.fn(), ...over,
});

afterEach(() => vi.restoreAllMocks());

describe("useReturn", () => {
  it("goes back in history when the previous page is ours", () => {
    const backSpy = vi.spyOn(window.history, "back").mockImplementation(() => {});
    const { result } = renderHook(() => useReturn({ fallback: "/blog/", canGoBack: () => true }));
    const e = click();
    result.current.onClick(e);
    expect(e.preventDefault).toHaveBeenCalled();
    expect(backSpy).toHaveBeenCalled();
  });

  it("lets the link open the fallback otherwise", () => {
    const { result } = renderHook(() => useReturn({ fallback: "/blog/", canGoBack: () => false }));
    const e = click();
    result.current.onClick(e);
    expect(e.preventDefault).not.toHaveBeenCalled();
    expect(result.current.href).toBe("/blog/");
  });

  it("uses the router's navigate for the fallback and for to()", () => {
    const navigate = vi.fn();
    const { result } = renderHook(() => useReturn({ fallback: "/blog/", navigate, canGoBack: () => false }));
    result.current.back();
    result.current.to("/about/");
    expect(navigate.mock.calls).toEqual([["/blog/"], ["/about/"]]);
  });

  it("leaves ctrl-click and middle-click to the browser", () => {
    const backSpy = vi.spyOn(window.history, "back").mockImplementation(() => {});
    const { result } = renderHook(() => useReturn({ fallback: "/", canGoBack: () => true }));
    result.current.onClick(click({ ctrlKey: true }));
    result.current.onClick(click({ button: 1 }));
    expect(backSpy).not.toHaveBeenCalled();
  });
});
