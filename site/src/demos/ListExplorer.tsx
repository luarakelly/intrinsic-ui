import {
  Button, Card, Collection, Empty, Input, Pagination, Stack, Text,
  useFilter, usePagination, useSearch, useSort,
} from "@luarakelly/intrinsic-ui";

type Post = { title: string; tags: string[]; year: number };

const posts: Post[] = [
  { title: "Intrinsic layout", tags: ["css", "layout"], year: 2024 },
  { title: "Fluid type scales", tags: ["css", "typography"], year: 2023 },
  { title: "Headless components", tags: ["react"], year: 2025 },
  { title: "Grid auto-fit", tags: ["css", "layout"], year: 2022 },
  { title: "Hooks over HOCs", tags: ["react"], year: 2021 },
  { title: "Design tokens", tags: ["css", "tokens"], year: 2026 },
  { title: "Polymorphic as prop", tags: ["react", "typescript"], year: 2024 },
];

const allTags = ["css", "layout", "react", "typography", "tokens", "typescript"];

// The hooks are plain data utilities: chain them in any order.
export default function ListExplorer() {
  const search = useSearch({ items: posts, keys: ["title"] });
  const filter = useFilter({ items: search.results, key: "tags", mode: "or" });
  const sort = useSort({ items: filter.results, defaultKey: "year", defaultDirection: "desc" });
  const pages = usePagination({ items: sort.sorted, perPage: 4 });

  return (
    <Stack gap="4">
      <Stack direction="row" gap="2" align="center">
        <Stack basis="12rem" grow={1}>
          <Input
            className="field"
            placeholder="Search titles…"
            value={search.query}
            onChange={(e) => { search.setQuery(e.target.value); pages.reset(); }}
            aria-label="Search titles"
          />
        </Stack>
        <Button className="btn" onClick={sort.toggleDirection}>
          Year {sort.direction === "desc" ? "↓" : "↑"}
        </Button>
      </Stack>

      <Stack direction="row" gap="2" aria-label="Filter by tag">
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className="tag"
            aria-pressed={filter.isActive(tag)}
            onClick={() => { filter.toggle(tag); pages.reset(); }}
          >
            {tag}
          </button>
        ))}
      </Stack>

      {pages.paginated.length === 0 ? (
        <Empty>No posts match.</Empty>
      ) : (
        <Collection minColumnWidth="11rem" gap="2">
          {pages.paginated.map((post) => (
            <Card key={post.title} className="card" gap="1">
              <Text as="strong">{post.title}</Text>
              <Text className="muted">{post.year} · {post.tags.join(", ")}</Text>
            </Card>
          ))}
        </Collection>
      )}

      <Pagination
        currentPage={pages.page}
        currentLabel={`${pages.page} / ${pages.totalPages}`}
        hasPrevious={pages.hasPrevious}
        hasNext={pages.hasNext}
        onPrevious={pages.goPrevious}
        onNext={pages.goNext}
      />
    </Stack>
  );
}
