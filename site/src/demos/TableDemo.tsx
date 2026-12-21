import { Table, Tag } from "@luarakelly/intrinsic-ui";

// The library's releases: tag date and number of commits, from git.
const releases = [
  { version: "0.1.0", date: "2026-12-16", commits: 70 },
  { version: "0.1.1", date: "2026-12-16", commits: 75 },
  { version: "0.1.2", date: "2026-12-21", commits: 80 },
  { version: "0.1.3", date: "2026-12-21", commits: 83 },
  { version: "0.2.0", date: "2026-12-21", commits: 97 },
  { version: "0.3.0", date: "2026-12-21", commits: 102 },
  { version: "0.3.1", date: "2026-12-21", commits: 105 },
];
const latest = "0.3.1";

export default function TableDemo() {
  return (
    <Table
      caption="Releases"
      rows={releases}
      rowKey="version"
      defaultSort={{ key: "commits", direction: "desc" }}
      columns={[
        {
          key: "version",
          header: "Version",
          rowHeader: true,
          sortable: true,
          render: (r) => (
            <>
              {r.version} {r.version === latest && <Tag>latest</Tag>}
            </>
          ),
        },
        {
          key: "date",
          header: "Date",
          sortable: true,
          render: (r) => <time dateTime={r.date} style={{ whiteSpace: "nowrap" }}>{r.date}</time>,
        },
        { key: "commits", header: "Commits", sortable: true, align: "end" },
      ]}
    />
  );
}
