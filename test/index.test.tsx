import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import * as lib from "../src/index";
import { Button, Card, Collection, Section, Stack, Text } from "../src/index";

describe("package entry", () => {
  it("exports every layer from the root", () => {
    for (const name of [
      "Stack", "Flex", "Grid", "Container", "Text", "Tag", "Button", "Input", "Image",
      "ErrorState", "Loader",
      "Section", "Card", "Collection", "Article", "Navigation", "Steps",
      "StepItem", "Dropdown", "Pagination", "Modal", "MenuSheet", "Table",
      "useSearch", "useFilter", "useSort", "usePagination", "useFetch", "useToggle",
      "Portal", "space",
    ]) {
      expect(lib, name).toHaveProperty(name);
    }
  });

  it("does not export anything named Error (it would shadow the global)", () => {
    expect(lib).not.toHaveProperty("Error");
  });

  it("renders the README example", () => {
    const posts = [{ slug: "a", title: "First" }, { slug: "b", title: "Second" }];
    const { container, getByText } = render(
      <Section gap="6">
        <Stack gap="2">
          <Text as="h2">Latest posts</Text>
        </Stack>
        <Collection minColumnWidth="18rem" gap="4">
          {posts.map((post) => (
            <Card key={post.slug} gap="3">
              <Text as="h3">{post.title}</Text>
              <Button as="a" href={`/blog/${post.slug}`}>Read</Button>
            </Card>
          ))}
        </Collection>
      </Section>,
    );
    expect(container.querySelector("section")).not.toBeNull();
    expect(container.querySelectorAll("ul > li")).toHaveLength(2);
    expect(getByText("Second")).toBeInTheDocument();
  });
});

describe("Text", () => {
  it("passes HTML attributes through to the element", () => {
    const { container } = render(<Text as="h2" id="t" aria-live="polite">Hi</Text>);
    const h2 = container.querySelector("h2")!;
    expect(h2.id).toBe("t");
    expect(h2.getAttribute("aria-live")).toBe("polite");
  });
});
