import { useRef } from "react";
import { Aside, Stack, TableOfContents, Text } from "@luarakelly/intrinsic-ui";

const sections = [
  { id: "toc-demo-intro", label: "Introduction" },
  { id: "toc-demo-setup", label: "Setup" },
  { id: "toc-demo-config", label: "Configuration", depth: 2 },
  { id: "toc-demo-usage", label: "Usage" },
];

// Scroll the box: the highlighted link follows the section you are reading.
// On a page, leave out `root` and the spy follows the page scroll.
export default function TocDemo() {
  const panel = useRef<HTMLDivElement>(null);
  return (
    <div ref={panel} style={{ height: "18rem", overflow: "auto" }}>
    <Stack direction="row" gap="4" align="flex-start">
      <Aside sticky="0" basis="11rem" grow={1} className="card">
        <TableOfContents items={sections} root={panel} label="Demo contents" linkClassName="toc-demo-link" />
      </Aside>
      <Stack basis="0" grow={999} minWidth="60%" gap="0">
        {sections.map((section) => (
          <section key={section.id} style={{ minHeight: "12rem" }}>
            <Text as="h3" id={section.id}>{section.label}</Text>
            <Text className="muted">Keep scrolling the box.</Text>
          </section>
        ))}
      </Stack>
    </Stack>
    </div>
  );
}
