import { Collection, Pagination, Stack, usePagination } from "@luarakelly/intrinsic-ui";

const items = Array.from({ length: 23 }, (_, i) => `Item ${i + 1}`);

// usePagination slices the data; Pagination renders the controls.
export default function PaginationDemo() {
  const { paginated, page, totalPages, hasPrevious, hasNext, goPrevious, goNext } =
    usePagination({ items, perPage: 6 });

  return (
    <Stack gap="4">
      <Collection minColumnWidth="7rem" gap="2">
        {paginated.map((item) => (
          <div key={item} className="box">{item}</div>
        ))}
      </Collection>
      <Pagination
        currentPage={page}
        currentLabel={`${page} / ${totalPages}`}
        hasPrevious={hasPrevious}
        hasNext={hasNext}
        onPrevious={goPrevious}
        onNext={goNext}
      />
    </Stack>
  );
}
