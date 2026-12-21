import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";

import { step, useHookCollection } from "./useHookCollection";
import { useResetOn } from "./useResetOn";

describe("useResetOn", () => {
  it("runs on a change, not on the first render", () => {
    const reset = vi.fn();
    const { rerender } = renderHook(({ q }) => useResetOn([q], reset), { initialProps: { q: "a" } });
    expect(reset).not.toHaveBeenCalled();
    rerender({ q: "a" });
    expect(reset).not.toHaveBeenCalled();
    rerender({ q: "b" });
    expect(reset).toHaveBeenCalledTimes(1);
  });
});

const posts = [
  { title: "Astro islands", tags: ["astro", "react"], status: "shipped", date: "2026-01-03" },
  { title: "React hooks", tags: ["react"], status: "wip", date: "2026-02-01" },
  { title: "CSS layers", tags: ["css"], status: "shipped", date: "2025-12-01" },
  { title: "Astro content", tags: ["astro"], status: "wip", date: "2026-03-10" },
  { title: "Testing", tags: ["react", "css"], status: "shipped", date: "2026-01-20" },
];

const setup = () =>
  renderHook(() =>
    useHookCollection(posts, {
      search: step.search({ keys: ["title", "tags"] }),
      tags: step.filter({ key: "tags" }),
      status: step.filter({ key: "status", multiple: false }),
      order: step.sort({ key: "date", direction: "desc" }),
      page: step.paginate({ perPage: 2 }),
    }),
  );

describe("useHookCollection", () => {
  it("chains the steps in order", () => {
    const { result } = setup();
    expect(result.current.count).toBe(5);
    expect(result.current.page.totalPages).toBe(3);
    expect(result.current.results.map((p) => p.title)).toEqual(["Astro content", "React hooks"]);

    act(() => result.current.tags.toggle("react"));
    expect(result.current.count).toBe(3);
    act(() => result.current.search.setQuery("astro"));
    expect(result.current.results.map((p) => p.title)).toEqual(["Astro islands"]);
    expect(result.current.isFiltered).toBe(true);
  });

  it("goes back to page 1 when an earlier step changes", () => {
    const { result } = setup();
    act(() => result.current.page.goNext());
    expect(result.current.page.page).toBe(2);
    act(() => result.current.status.toggle("shipped"));
    expect(result.current.page.page).toBe(1);
  });

  it("allows one value at a time with multiple: false", () => {
    const { result } = setup();
    act(() => result.current.status.toggle("shipped"));
    act(() => result.current.status.toggle("wip"));
    expect(result.current.status.active).toEqual(["wip"]);
    act(() => result.current.status.toggle("wip"));
    expect(result.current.status.hasActive).toBe(false);
  });

  it("lists the filter options from the whole list", () => {
    const { result } = setup();
    act(() => result.current.search.setQuery("css"));
    expect(result.current.tags.options).toEqual(["astro", "css", "react"]);
  });

  it("flips the sort direction and resets everything", () => {
    const { result } = setup();
    act(() => result.current.order.sortBy("date"));
    expect(result.current.results[0].title).toBe("CSS layers");
    act(() => {
      result.current.tags.toggle("css");
      result.current.search.setQuery("x");
    });
    act(() => result.current.reset());
    expect(result.current.isFiltered).toBe(false);
    expect(result.current.order.direction).toBe("desc");
    expect(result.current.count).toBe(5);
  });

  it("refuses reserved step names", () => {
    expect(() =>
      renderHook(() => useHookCollection(posts, { results: step.paginate() } as any)),
    ).toThrow(/reserved/);
  });
});
