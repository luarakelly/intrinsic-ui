import {
  Button, Card, Collection, Empty, Input, Pagination, Stack, Text,
  step, useHookCollection,
} from "@luarakelly/intrinsic-ui";

type Post = { title: string; tags: string[]; status: string; year: number };

const posts: Post[] = [
  { title: "Intrinsic layout", tags: ["css", "layout"], status: "published", year: 2024 },
  { title: "Fluid type scales", tags: ["css", "typography"], status: "draft", year: 2023 },
  { title: "Headless components", tags: ["react"], status: "published", year: 2025 },
  { title: "Grid auto-fit", tags: ["css", "layout"], status: "published", year: 2022 },
  { title: "Hooks over HOCs", tags: ["react"], status: "draft", year: 2021 },
  { title: "Design tokens", tags: ["css", "tokens"], status: "published", year: 2026 },
  { title: "Polymorphic as prop", tags: ["react", "typescript"], status: "published", year: 2024 },
];

// One hook for the whole list: no page reset to wire by hand.
export default function CollectionDemo() {
  const list = useHookCollection(posts, {
    search: step.search({ keys: ["title"] }),
    tags: step.filter({ key: "tags" }),
    status: step.filter({ key: "status", multiple: false }),
    order: step.sort({ key: "year", direction: "desc" }),
    page: step.paginate({ perPage: 4 }),
  });

  return (
    <Stack gap="4">
      <Stack direction="row" gap="2" align="center">
        <Stack basis="12rem" grow={1}>
          <Input
            className="field"
            placeholder="Search titles…"
            value={list.search.query}
            onChange={(e) => list.search.setQuery(e.target.value)}
            aria-label="Search titles"
          />
        </Stack>
        <Button className="btn" onClick={list.order.toggleDirection}>
          Year {list.order.direction === "desc" ? "↓" : "↑"}
        </Button>
        {list.isFiltered && <Button className="btn" onClick={list.reset}>Clear</Button>}
      </Stack>

      <Stack direction="row" gap="2" aria-label="Status (one at a time)">
        {list.status.options.map((status) => (
          <button key={status} type="button" className="tag" aria-pressed={list.status.isActive(status)} onClick={() => list.status.toggle(status)}>
            {status}
          </button>
        ))}
      </Stack>
      <Stack direction="row" gap="2" aria-label="Tags (all must match)">
        {list.tags.options.map((tag) => (
          <button key={tag} type="button" className="tag" aria-pressed={list.tags.isActive(tag)} onClick={() => list.tags.toggle(tag)}>
            {tag}
          </button>
        ))}
      </Stack>

      <Text className="muted">{list.count} of {posts.length} posts</Text>

      {list.results.length === 0 ? (
        <Empty>No posts match.</Empty>
      ) : (
        <Collection minColumnWidth="11rem" gap="2">
          {list.results.map((post) => (
            <Card key={post.title} className="card" gap="1">
              <Text as="strong">{post.title}</Text>
              <Text className="muted">{post.year} · {post.status} · {post.tags.join(", ")}</Text>
            </Card>
          ))}
        </Collection>
      )}

      <Pagination
        currentPage={list.page.page}
        currentLabel={`${list.page.page} / ${list.page.totalPages}`}
        hasPrevious={list.page.hasPrevious}
        hasNext={list.page.hasNext}
        onPrevious={list.page.goPrevious}
        onNext={list.page.goNext}
      />
    </Stack>
  );
}
