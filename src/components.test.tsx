import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { createRef } from "react";

import { Empty } from "./primitives/feedback/Empty";
import { Error as ErrorState } from "./primitives/feedback/Error";
import { Success } from "./primitives/feedback/Success";
import { Toast } from "./primitives/feedback/Toast";
import { Button } from "./primitives/inputs/Button";
import { Stack } from "./primitives/layout/Stack";
import { Flex } from "./primitives/layout/Flex";
import { Collection } from "./semantic-wrappers/Collection";
import { Section } from "./semantic-wrappers/Section";

describe("Button", () => {
  it("does not leak its own props onto the DOM element", () => {
    const { container } = render(
      <Button as="a" href="/blog" gap="4" fullWidth>
        Blog
      </Button>,
    );
    const a = container.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/blog");
    expect(a.hasAttribute("gap")).toBe(false);
    expect(a.hasAttribute("fullwidth")).toBe(false);
    expect(a.style.width).toBe("100%");
  });

  it("leaves its default look to CSS, so the user's classes win", () => {
    const { container } = render(<Button className="gap-4 underline">Go</Button>);
    const button = container.querySelector("button")!;
    expect(button.className).toBe("button show-inline-flex gap-4 underline");
    expect(button.getAttribute("style")).toBeNull();
  });

  it("sets only the props you pass inline", () => {
    const { container } = render(<Button gap="1">Go</Button>);
    expect(container.querySelector("button")!.getAttribute("style")).toBe("gap: var(--space-1);");
  });

  it("defaults to type=button so it never submits a form by accident", () => {
    const { container } = render(<Button>Go</Button>);
    expect(container.querySelector("button")!.getAttribute("type")).toBe("button");
  });
});

describe("Collection", () => {
  it("renders a valid list: every child sits in an <li>", () => {
    const { container } = render(
      <Collection>
        <div>one</div>
        <a href="#">two</a>
        <li>three</li>
      </Collection>,
    );
    const ul = container.querySelector("ul")!;
    expect([...ul.children].map((c) => c.tagName)).toEqual(["LI", "LI", "LI"]);
    expect(ul.querySelectorAll("li li")).toHaveLength(0);
  });
});

describe("Section", () => {
  it("passes HTML attributes such as id through (needed for the #contact link)", () => {
    const { container } = render(<Section id="contact">x</Section>);
    expect(container.querySelector("section#contact")).not.toBeNull();
  });

  it("emits responsive grid CSS with a selector-safe class name", () => {
    const { container } = render(
      <Section responsiveColumns={{ base: "1fr", md: "1fr 1fr" }}>x</Section>,
    );
    const cls = [...container.querySelector("section")!.classList].find((c) => c.startsWith("grid-"))!;
    expect(cls).toMatch(/^grid-[A-Za-z0-9_-]+$/);
    expect(container.querySelector("style")!.textContent).toContain(`.${cls}`);
  });
});

describe("token fixes", () => {
  it("PageShell's default gap is a real scale token", async () => {
    const { PageShell } = await import("./semantic-wrappers/PageShell");
    const { container } = render(<PageShell />);
    expect(container.querySelector("main")!.style.gap).toBe("var(--space-7)");
  });
});

describe("Stack wrapping", () => {
  it("wraps rows by default but not columns", async () => {
    const { Stack } = await import("./primitives/layout/Stack");
    const { container } = render(
      <>
        <Stack direction="row" data-testid="row" />
        <Stack data-testid="column" />
        <Stack wrap="wrap" data-testid="forced" />
      </>,
    );
    const el = (id: string) => container.querySelector(`[data-testid="${id}"]`) as HTMLElement;
    // the default wrapping comes from CSS: :where(.stack) does not wrap, :where(.stack-row) does
    expect(el("row").className).toBe("flex stack stack-row");
    expect(el("row").style.flexWrap).toBe("");
    expect(el("column").className).toBe("flex stack");
    expect(el("forced").style.flexWrap).toBe("wrap");
  });
});

describe("defaults never override the user's classes", () => {
  it("Stack, Flex, Grid and Text set no inline style unless a prop asks for one", async () => {
    const { Stack } = await import("./primitives/layout/Stack");
    const { Grid } = await import("./primitives/layout/Grid");
    const { Text } = await import("./primitives/typography/Text");
    const { container } = render(
      <>
        <Stack className="gap-2 hide" data-testid="stack" />
        <Flex data-testid="flex" />
        <Grid data-testid="grid" />
        <Text truncate data-testid="text">Hi</Text>
      </>,
    );
    for (const id of ["stack", "flex", "grid", "text"]) {
      expect(container.querySelector(`[data-testid="${id}"]`)!.getAttribute("style")).toBeNull();
    }
    expect(container.querySelector('[data-testid="stack"]')!.className).toBe("flex stack gap-2 hide");
    expect(container.querySelector('[data-testid="grid"]')!.className).toBe("grid");
    expect(container.querySelector('[data-testid="text"]')!.className).toBe("text text-truncate");
  });

  it("the props you pass are still set inline", async () => {
    const { Stack } = await import("./primitives/layout/Stack");
    const { Grid } = await import("./primitives/layout/Grid");
    const { container } = render(
      <>
        <Stack direction="row" gap="5" data-testid="stack" />
        <Grid minColumnWidth="10rem" gap="2" fullWidth={false} data-testid="grid" />
      </>,
    );
    const stack = (container.querySelector('[data-testid="stack"]') as HTMLElement).style;
    expect(stack.flexDirection).toBe("row");
    expect(stack.gap).toBe("var(--space-5)");
    const grid = (container.querySelector('[data-testid="grid"]') as HTMLElement).style;
    expect(grid.gridTemplateColumns).toBe("repeat(auto-fit, minmax(10rem, 1fr))");
    expect(grid.gap).toBe("var(--space-2)");
    expect(grid.width).toBe("auto");
  });
});

describe("feedback components", () => {
  it("set no inline styles, so the user's classes win", () => {
    const { container } = render(
      <>
        <Empty className="font-mono">a</Empty>
        <ErrorState className="font-mono">b</ErrorState>
        <Success className="font-mono">c</Success>
        <Toast className="font-mono">d</Toast>
      </>,
    );
    const els = [...container.children] as HTMLElement[];
    expect(els.map((el) => el.className)).toEqual([
      "empty-state font-mono",
      "error-state font-mono",
      "success-state font-mono",
      "toast font-mono",
    ]);
    for (const el of els) expect(el.getAttribute("style")).toBeNull();
  });

  it("still apply the style prop", () => {
    const { container } = render(<Empty style={{ textAlign: "left" }}>x</Empty>);
    expect((container.firstChild as HTMLElement).style.textAlign).toBe("left");
  });
});

describe("refs", () => {
  it("reach the DOM element through Flex and Stack", () => {
    const flex = createRef<HTMLDivElement>();
    const stack = createRef<HTMLElement>();
    render(
      <>
        <Flex ref={flex}>a</Flex>
        <Stack as="section" ref={stack}>b</Stack>
      </>,
    );
    expect(flex.current?.tagName).toBe("DIV");
    expect(stack.current?.tagName).toBe("SECTION");
  });
});

describe("wrappers leave their defaults to CSS", () => {
  it("List, Navigation, Collection, Hero, Steps, Section and Image set no inline style by default", async () => {
    const { List } = await import("./semantic-wrappers/List");
    const { Navigation } = await import("./semantic-wrappers/Navigation");
    const { Hero } = await import("./semantic-wrappers/Hero");
    const { Steps } = await import("./semantic-wrappers/Steps");
    const { Image } = await import("./primitives/media/Image");
    const { container } = render(
      <>
        <List data-testid="list" className="mine" />
        <Navigation data-testid="navigation" />
        <Collection data-testid="collection">
          <span>a</span>
        </Collection>
        <Hero data-testid="hero" />
        <Steps data-testid="steps" />
        <Section data-testid="section" />
        <Image data-testid="image" src="/a.png" alt="" />
      </>,
    );
    for (const id of ["list", "navigation", "collection", "hero", "steps", "section", "image"]) {
      expect(container.querySelector(`[data-testid="${id}"]`)!.getAttribute("style"), id).toBeNull();
    }
    expect(container.querySelector('[data-testid="collection"] > li')!.getAttribute("style")).toBeNull();
    expect(container.querySelector('[data-testid="list"]')!.className).toBe("flex stack list mine");
  });

  it("a column Navigation does not wrap", async () => {
    const { Navigation } = await import("./semantic-wrappers/Navigation");
    const { container } = render(<Navigation direction="column" />);
    const nav = container.querySelector("nav")!;
    expect(nav.style.flexDirection).toBe("column");
    expect(nav.style.flexWrap).toBe("nowrap");
  });
});
