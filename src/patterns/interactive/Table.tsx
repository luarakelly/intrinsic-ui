import * as React from "react";

import { readPath, sortItems, type SortDirection } from "../hooks/listOps";

export type TableSort = { key: string; direction: SortDirection };

export type TableColumn<T> = {
  /** The field the column shows and sorts by; a dotted key ("author.name") reads nested values. */
  key: string;
  /** The column's heading. */
  header: React.ReactNode;
  /** The cell's content. Default: the field's value (dates as local dates, arrays joined). */
  render?: (row: T, index: number) => React.ReactNode;
  /** Let the user sort by this column from its heading. */
  sortable?: boolean;
  /** The cell names its row (a <th scope="row">), e.g. the name column. */
  rowHeader?: boolean;
  /** Set inline only when passed. */
  align?: "start" | "center" | "end";
  width?: React.CSSProperties["width"];
  /** Classes for this column's heading and cells. */
  className?: string;
};

export type TableProps<T> = Omit<
  React.TableHTMLAttributes<HTMLTableElement>,
  "children" | "rows"
> & {
  columns: TableColumn<T>[];
  rows: T[];
  /** A unique key per row: a field name, or a function. */
  rowKey: (keyof T & string) | ((row: T, index: number) => React.Key);
  /** Shown above the table and names it for screen readers. */
  caption?: React.ReactNode;
  /** Shown in one full-width cell when there are no rows. */
  empty?: React.ReactNode;
  /** Initial sort, when you don't control it. */
  defaultSort?: TableSort;
  /** Controlled sort; pair with onSortChange. */
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort) => void;
  /** Sort the rows here (default). Set false when `rows` come already sorted, e.g. from a server. */
  sortRows?: boolean;
  /** Name of the scroll area for screen readers; defaults to a string caption. */
  scrollLabel?: string;
  /** Classes for the wrapper that scrolls sideways when the table is wider than the page. */
  wrapperClassName?: string;
};

function formatValue(value: unknown): React.ReactNode {
  if (value == null) return "";
  if (value instanceof Date) return value.toLocaleDateString();
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "object") return String(value);
  return value as React.ReactNode;
}

function cellStyle<T>(column: TableColumn<T>, withWidth: boolean): React.CSSProperties | undefined {
  if (!column.align && !(withWidth && column.width !== undefined)) return undefined;
  return {
    ...(column.align && { textAlign: column.align }),
    ...(withWidth && column.width !== undefined && { width: column.width }),
  };
}

/**
 * A data table: columns describe what to show, rows are your data. Headings of `sortable` columns
 * are buttons that sort the rows (click again to reverse), with `aria-sort` for screen readers.
 * When the table is wider than the page, it scrolls sideways inside its wrapper instead of
 * stretching the page; with a caption, that wrapper is a labelled region you can scroll with the
 * keyboard.
 *
 * Its default look (full width, collapsed borders, padded cells with a line between rows) comes
 * from `:where(.table)` in the styles, so any class of yours wins. Only `align` and `width` are
 * inline, when you pass them.
 *
 * @example
 * <Table
 *   caption="Releases"
 *   rows={releases}
 *   rowKey="version"
 *   defaultSort={{ key: "date", direction: "desc" }}
 *   columns={[
 *     { key: "version", header: "Version", rowHeader: true },
 *     { key: "date", header: "Date", sortable: true },
 *     { key: "downloads", header: "Downloads", sortable: true, align: "end" },
 *   ]}
 * />
 */
export function Table<T extends object>({
  columns,
  rows,
  rowKey,
  caption,
  empty,
  defaultSort,
  sort: sortProp,
  onSortChange,
  sortRows = true,
  scrollLabel,
  wrapperClassName,
  className,
  ...props
}: TableProps<T>) {
  const [innerSort, setInnerSort] = React.useState<TableSort | null>(defaultSort ?? null);
  const controlled = sortProp !== undefined;
  const sort = controlled ? sortProp : innerSort;

  const shown = React.useMemo(
    () => (sort && sortRows ? sortItems(rows, sort.key, sort.direction) : rows),
    [rows, sort, sortRows],
  );

  function sortBy(key: string) {
    const next: TableSort =
      sort?.key === key
        ? { key, direction: sort.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" };
    if (!controlled) setInnerSort(next);
    onSortChange?.(next);
  }

  function keyOf(row: T, index: number): React.Key {
    return typeof rowKey === "function" ? rowKey(row, index) : String(readPath(row, rowKey));
  }

  const label = scrollLabel ?? (typeof caption === "string" ? caption : undefined);

  return (
    <div
      className={["table-scroll", wrapperClassName].filter(Boolean).join(" ")}
      {...(label && { role: "region", "aria-label": label, tabIndex: 0 })}
    >
      <table {...props} className={["table", className].filter(Boolean).join(" ")}>
        {caption != null && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column) => {
              const active = sort?.key === column.key;
              return (
                <th
                  key={column.key}
                  scope="col"
                  className={column.className}
                  style={cellStyle(column, true)}
                  aria-sort={
                    column.sortable && active
                      ? sort.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  {column.sortable ? (
                    <button type="button" className="table-sort" onClick={() => sortBy(column.key)}>
                      {column.header}
                      <span className="table-sort-icon" aria-hidden="true">
                        {active ? (sort.direction === "asc" ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {shown.length === 0 && empty != null ? (
            <tr>
              <td colSpan={columns.length} className="table-empty">
                {empty}
              </td>
            </tr>
          ) : (
            shown.map((row, index) => (
              <tr key={keyOf(row, index)}>
                {columns.map((column) => {
                  const content = column.render
                    ? column.render(row, index)
                    : formatValue(readPath(row, column.key));
                  const Cell = column.rowHeader ? "th" : "td";
                  return (
                    <Cell
                      key={column.key}
                      {...(column.rowHeader && { scope: "row" })}
                      className={column.className}
                      style={cellStyle(column, false)}
                    >
                      {content}
                    </Cell>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
