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
};

export const Stack = React.forwardRef(function Stack({
  direction = "column",
  gap = "3",
  align,
  justify,
  wrap,
  grow,
  shrink,
  minWidth = "0",
  as,
  className,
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
      // Rows wrap by default: that is what makes them adapt. Columns don't:
      // wrapping a column has no benefit, and a multi-line flex container
      // sizes children to their content, so a long code line or URL would
      // push the whole column wider than its container.
      wrap={wrap ?? (direction === "row" ? "wrap" : "nowrap")}
      grow={grow}
      shrink={shrink}
      minWidth={minWidth}
      className={className}
      {...props}
    />
  );
}) as (props: StackProps) => React.ReactElement | null;
