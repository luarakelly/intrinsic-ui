import * as React from "react";
import type { SpaceToken, MinWidthToken } from "../../types/cssTokens";
import { space, minWidth as resolveMinWidth } from "../../utils/cssTokensResolver";

type ElementType = React.ElementType;

export type FlexOwnProps<C extends ElementType = "div"> = {
  as?: C;
  direction?: React.CSSProperties["flexDirection"];
  align?: React.CSSProperties["alignItems"];
  justify?: React.CSSProperties["justifyContent"];
  wrap?: React.CSSProperties["flexWrap"];
  gap?: SpaceToken;
  grow?: React.CSSProperties["flexGrow"];
  shrink?: React.CSSProperties["flexShrink"];
  basis?: React.CSSProperties["flexBasis"];
  fullWidth?: boolean;
  fullHeight?: boolean;
  width?: React.CSSProperties["width"];
  height?: React.CSSProperties["height"];
  minWidth?: MinWidthToken;
  minHeight?: React.CSSProperties["minHeight"];
  maxWidth?: React.CSSProperties["maxWidth"];
  maxHeight?: React.CSSProperties["maxHeight"];
  inline?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

export type FlexProps<C extends ElementType = "div"> =
  FlexOwnProps<C> &
  Omit<React.ComponentPropsWithRef<C>, keyof FlexOwnProps<C>>;

function FlexInner<C extends ElementType = "div">({
  as,
  direction,
  align,
  justify,
  wrap,
  gap,
  grow,
  shrink,
  basis,
  fullWidth = false,
  fullHeight = false,
  width,
  height,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,
  inline = false,
  className,
  style,
  children,
  ...rest
}: FlexProps<C>, ref: React.ForwardedRef<Element>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component
      {...rest}
      ref={ref}
      // the defaults (display, row, no wrap, min-width 0) come from :where(.flex) in the styles,
      // so the user's classes win; only the props passed are set inline
      className={["flex", inline && "flex-inline", className].filter(Boolean).join(" ")}
      style={{
        flexDirection: direction,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap,
        gap: space(gap),
        flexGrow: grow,
        flexShrink: shrink,
        flexBasis: basis,
        width: fullWidth ? "100%" : width,
        height: fullHeight ? "100%" : height,
        minWidth: resolveMinWidth(minWidth),
        minHeight,
        maxWidth,
        maxHeight,
        ...style,
      }}
    >
      {children}
    </Component>
  );
}

/**
 * Forwards its ref to the rendered element, so hooks that need the DOM node
 * (useElementSize, useScrollSpy, useClickOutside, ...) work on every layout component.
 */
export const Flex = React.forwardRef(FlexInner as any) as unknown as (<C extends ElementType = "div">(
  props: FlexProps<C>,
) => React.ReactElement | null) & { displayName?: string };
Flex.displayName = "Flex";
