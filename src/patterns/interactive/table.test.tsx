import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, within } from "@testing-library/react";

import { Table, type TableColumn } from "./Table";

type Release = { version: string; date: string; commits: number };

// The library's own releases: tag date and commit count, from git.
const rows: Release[] = [
  { version: "0.1.0", date: "2026-12-16", commits: 70 },
  { version: "0.3.1", date: "2026-12-21", commits: 105 },
  { version: "0.2.0", date: "2026-12-21", commits: 97 },
];

const columns: TableColumn<Release>[] = [
  { key: "version", header: "Version", rowHeader: true },
  { key: "date", header: "Date" },
  { key: "commits", header: "Commits", sortable: true, align: "end" },
];

function versions(container: HTMLElement) {
  return [...container.querySelectorAll("tbody th")].map((th) => th.textContent);
}

describe("Table", () => {
  it("renders a captioned table with column and row headers", () => {
    const { getByRole, getAllByRole } = render(
      <Table caption="Releases" columns={columns} rows={rows} rowKey="version" />,
    );
    const table = getByRole("table", { name: "Releases" });
    expect(getAllByRole("columnheader").map((th) => th.textContent?.replace(/[↕↑↓]/, ""))).toEqual([
      "Version", "Date", "Commits",
    ]);
    expect(within(table).getAllByRole("rowheader").map((th) => th.textContent)).toEqual([
      "0.1.0", "0.3.1", "0.2.0",
    ]);
  });

  it("is wrapped in a labelled region you can scroll with the keyboard", () => {
    const { getByRole } = render(
      <Table caption="Releases" columns={columns} rows={rows} rowKey="version" />,
    );
    const region = getByRole("region", { name: "Releases" });
    expect(region.className).toBe("table-scroll");
    expect(region.getAttribute("tabindex")).toBe("0");
  });

  it("sorts by a sortable column and reverses on a second click", () => {
    const { container, getByRole } = render(
      <Table columns={columns} rows={rows} rowKey="version" />,
    );
    const commits = getByRole("button", { name: /Commits/ });

    fireEvent.click(commits);
    expect(versions(container)).toEqual(["0.1.0", "0.2.0", "0.3.1"]);
    expect(commits.closest("th")!.getAttribute("aria-sort")).toBe("ascending");

    fireEvent.click(commits);
    expect(versions(container)).toEqual(["0.3.1", "0.2.0", "0.1.0"]);
    expect(commits.closest("th")!.getAttribute("aria-sort")).toBe("descending");
  });

  it("starts from defaultSort, and can be controlled", () => {
    const { container, rerender, getByRole } = render(
      <Table columns={columns} rows={rows} rowKey="version" defaultSort={{ key: "commits", direction: "desc" }} />,
    );
    expect(versions(container)).toEqual(["0.3.1", "0.2.0", "0.1.0"]);

    const onSortChange = vi.fn();
    rerender(
      <Table columns={columns} rows={rows} rowKey="version" sort={{ key: "commits", direction: "asc" }} onSortChange={onSortChange} />,
    );
    expect(versions(container)).toEqual(["0.1.0", "0.2.0", "0.3.1"]);
    fireEvent.click(getByRole("button", { name: /Commits/ }));
    expect(onSortChange).toHaveBeenCalledWith({ key: "commits", direction: "desc" });
    // controlled: the order only changes when the parent passes a new sort
    expect(versions(container)).toEqual(["0.1.0", "0.2.0", "0.3.1"]);
  });

  it("renders cells with render(), and shows `empty` when there are no rows", () => {
    const { container, rerender, getByText } = render(
      <Table
        columns={[{ key: "version", header: "Version", render: (r: Release) => <a href={`#v${r.version}`}>v{r.version}</a> }]}
        rows={rows}
        rowKey="version"
      />,
    );
    expect(container.querySelector('a[href="#v0.3.1"]')!.textContent).toBe("v0.3.1");

    rerender(<Table columns={columns} rows={[]} rowKey="version" empty="No releases yet" />);
    expect(getByText("No releases yet").getAttribute("colspan")).toBe("3");
  });

  it("leaves its look to CSS: only align and width are inline", () => {
    const { container } = render(
      <Table className="my-table" columns={columns} rows={rows} rowKey="version" />,
    );
    const table = container.querySelector("table")!;
    expect(table.className).toBe("table my-table");
    expect(table.getAttribute("style")).toBeNull();
    expect(container.querySelector("tbody td")!.getAttribute("style")).toBeNull();
    expect(container.querySelectorAll("tbody td")[1].getAttribute("style")).toBe("text-align: end;");
  });
});
