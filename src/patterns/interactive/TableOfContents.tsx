import * as React from "react";

import { Navigation, type NavigationProps } from "../../semantic-wrappers/Navigation";
import { List } from "../../semantic-wrappers/List";
import { useScrollSpy } from "../hooks/useScrollSpy";

export type TocItem = {
  /** The heading's id (the link goes to #id). */
  id: string;
  label: React.ReactNode;
  /** Nesting level, from 1 (default). Deeper items are indented. */
  depth?: number;
};

export type TableOfContentsProps = Omit<NavigationProps, "children"> & {
  items: TocItem[];
  /** The nav's accessible name (default "On this page"). */
  label?: string;
  /** Controls the highlighted item yourself; by default it follows the scroll (useScrollSpy). */
  activeId?: string | null;
  /** Where the reading line is, as a fraction of the visible height (default 0.3). */
  line?: number;
  /** The scrolling panel holding the headings, when it isn't the page. */
  root?: React.RefObject<HTMLElement | null>;
  /** Class for each link, to style them and the current one (`[aria-current]`). */
  linkClassName?: string;
};

/**
 * A list of links to the page's headings. The section being read is marked with
 * aria-current="location"; style it with `[aria-current]`.
 *
 * @example
 * <TableOfContents items={[{ id: "intro", label: "Intro" }, { id: "api", label: "API", depth: 2 }]} />
 */
export function TableOfContents({
  items,
  label = "On this page",
  activeId,
  line,
  root,
  linkClassName,
  className,
  ...props
}: TableOfContentsProps) {
  const followed = useScrollSpy(activeId === undefined ? items.map((item) => item.id) : [], { line, root });
  const current = activeId === undefined ? followed : activeId;

  return (
    <Navigation
      aria-label={label}
      direction="column"
      align="stretch"
      gap="0"
      className={["toc", className].filter(Boolean).join(" ")}
      {...props}
    >
      <List gap="1">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === current ? "location" : undefined}
              className={["toc-link", linkClassName].filter(Boolean).join(" ")}
              style={{ "--toc-depth": item.depth ?? 1 } as React.CSSProperties}
            >
              {item.label}
            </a>
          </li>
        ))}
      </List>
    </Navigation>
  );
}
