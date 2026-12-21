import * as React from "react";

import { Flex } from "./Flex";
import type { SpaceToken, MinWidthToken } from "../../types/cssTokens";

export type StackProps = Omit<
  React.ComponentProps<typeof Flex>,
  "direction"
> & {
  direction?: "row" | "column";
  gap?: SpaceToken;
  minWidth?: MinWidthToken;
  /**
   * Keeps the element in view while its container scrolls.
   * `true`: just under a sticky Header (via --sticky-top), or at the top.
   * A length ("0", "2rem", "calc(...)"): at that distance from the top.
   */
  sticky?: boolean | string;
};

export const Stack = React.forwardRef(function Stack({
  direction,
  gap,
  align,
  justify,
  wrap,
  grow,
  shrink,
  minWidth,
  as,
  sticky,
  className,
  style,
  ...props
}: StackProps, ref: React.ForwardedRef<any>) {
  return (
    <Flex
      ref={ref}
      as={as}
      direction={direction}
      gap={gap}
      align={align}
      justify={justify}
      // The defaults (a column, gap 3, no wrap; a row wraps) come from :where(.stack) and
      // :where(.stack-row) in the styles, so the user's classes win. Rows wrap by default:
      // that is what makes them adapt. Columns don't: wrapping a column has no benefit, and a
      // multi-line flex container sizes children to their content, so a long code line or URL
      // would push the whole column wider than its container.
      wrap={wrap}
      grow={grow}
      shrink={shrink}
      minWidth={minWidth}
      className={[
        "stack",
        direction === "row" && "stack-row",
        sticky !== undefined && sticky !== false && "is-sticky",
        className,
      ].filter(Boolean).join(" ")}
      style={
        typeof sticky === "string"
          ? ({ "--sticky-offset": sticky === "0" ? "0px" : sticky, ...style } as React.CSSProperties)
          : style
      }
      {...props}
    />
  );
}) as (props: StackProps) => React.ReactElement | null;
