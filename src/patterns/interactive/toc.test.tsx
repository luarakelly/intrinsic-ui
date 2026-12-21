import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { TableOfContents } from "./TableOfContents";

const items = [
  { id: "intro", label: "Intro" },
  { id: "api", label: "API" },
  { id: "props", label: "Props", depth: 2 },
];

describe("TableOfContents", () => {
  it("links to each heading inside a labelled nav", () => {
    const { getByRole, getAllByRole } = render(<TableOfContents items={items} />);
    expect(getByRole("navigation", { name: "On this page" })).toBeTruthy();
    expect(getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["#intro", "#api", "#props"]);
  });

  it("marks the active item with aria-current when controlled", () => {
    const { getByText } = render(<TableOfContents items={items} activeId="api" />);
    expect(getByText("API").getAttribute("aria-current")).toBe("location");
    expect(getByText("Intro").getAttribute("aria-current")).toBeNull();
    expect(getByText("Props").getAttribute("style")).toContain("--toc-depth: 2");
  });

  it("follows the headings on the page by default", () => {
    const headings = document.createElement("div");
    headings.innerHTML = '<h2 id="intro">Intro</h2><h2 id="api">API</h2>';
    document.body.appendChild(headings);
    const { container } = render(<TableOfContents items={items.slice(0, 2)} />);
    // jsdom has no layout: every heading sits at the top, past the reading line, so the last one is current
    const current = container.querySelector("[aria-current]");
    expect(current?.getAttribute("href")).toBe("#api");
    headings.remove();
  });
});
