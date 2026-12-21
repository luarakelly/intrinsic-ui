import * as React from "react";

type TagElement = "span" | "li" | "a" | "button";

type TagOwnProps<C extends React.ElementType = "span"> = {
  /** `span` by default; `li` inside a List, `a` for a link, `button` for a filter chip. */
  as?: C extends TagElement ? C : TagElement;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

// Own props plus the element's normal HTML attributes (href, onClick, aria-pressed, ...).
export type TagProps<C extends React.ElementType = "span"> = TagOwnProps<C> &
  Omit<React.ComponentPropsWithoutRef<C>, keyof TagOwnProps<C>>;

/**
 * A small label: a topic, a status, a technology. As a button it is a filter chip: pass
 * `aria-pressed` and the pressed look applies.
 *
 * Its default look (a small rounded pill with a border) comes from `:where(.tag)` in the styles,
 * so any class of yours wins. No font is set: it uses the font around it.
 *
 * @example
 * <List direction="row" gap="2">
 *   {post.tags.map((t) => <Tag as="li" key={t}>{t}</Tag>)}
 * </List>
 * <Tag as="button" aria-pressed={active} onClick={toggle}>React</Tag>
 */
export function Tag<C extends React.ElementType = "span">({
  as,
  className,
  style,
  children,
  ...rest
}: TagProps<C>) {
  const Component = (as || "span") as React.ElementType;
  const extra = Component === "button" && !("type" in rest) ? { type: "button" } : null;

  return (
    <Component
      {...extra}
      {...rest}
      className={["tag", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </Component>
  );
}
