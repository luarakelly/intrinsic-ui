import * as React from "react";

type ElementType = React.ElementType;

type TextElement =
  | "span"
  | "p"
  | "label"
  | "small"
  | "strong"
  | "em"
  | "blockquote"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

type TextOwnProps<C extends ElementType = "span"> = {
  as?: C extends TextElement ? C : TextElement;

  className?: string;
  style?: React.CSSProperties;

  truncate?: boolean;

  children?: React.ReactNode;
};

// Own props plus the element's normal HTML attributes (id, aria-*, title, ...),
// which are passed through to the rendered element.
export type TextProps<C extends ElementType = "span"> = TextOwnProps<C> &
  Omit<React.ComponentPropsWithoutRef<C>, keyof TextOwnProps<C>>;

export function Text<C extends ElementType = "span">({
  as,
  className,
  style,
  truncate = false,
  children,
  ...rest
}: TextProps<C>) {
  const Component = (as || "span") as ElementType;

  return (
    <Component
      {...rest}
      // min-width 0, breaking long words, and the truncation come from :where(.text) and
      // :where(.text-truncate) in the styles, so the user's classes win
      className={["text", truncate && "text-truncate", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </Component>
  );
}