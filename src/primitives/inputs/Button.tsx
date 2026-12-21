import * as React from "react";

import type { Scale } from "../../types/cssTokens";
import { space } from "../../utils/cssTokensResolver";

type ButtonElement = "button" | "a";

type BaseProps = {
  as?: ButtonElement;

  gap?: Scale;

  fullWidth?: boolean;

  children?: React.ReactNode;

  className?: string;
  style?: React.CSSProperties;
};

type ButtonAsButton = BaseProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof BaseProps
  > & {
    as?: "button";
  };

type ButtonAsAnchor = BaseProps &
  Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof BaseProps
  > & {
    as: "a";
  };

export type ButtonProps =
  | ButtonAsButton
  | ButtonAsAnchor;

/**
 * A button, or a link that looks like one with `as="a"`. Its default look (centred content, a
 * small gap, touch-size height, no underline, no wrapping) comes from `:where(.button)` in the
 * styles, so any class of yours wins. Only the props you pass (`gap`, `fullWidth`) are set inline.
 */
export function Button(props: ButtonProps) {
  const {
    gap,

    fullWidth = false,

    className,
    style,

    children,
  } = props;

  const mergedStyle: React.CSSProperties | undefined =
    gap !== undefined || fullWidth || style
      ? {
          ...(gap !== undefined && { gap: space(gap) }),
          ...(fullWidth && { width: "100%" }),
          ...style,
        }
      : undefined;

  const classes = ["button", "show-inline-flex", className].filter(Boolean).join(" ");

  // Strip the component's own props so they never reach the DOM as unknown attributes.
  if (props.as === "a") {
    const {
      as: _as,
      gap: _gap,
      fullWidth: _fullWidth,
      className: _className,
      style: _style,
      children: _children,
      ...anchorProps
    } = props;

    return (
      <a
        {...anchorProps}
        className={classes}
        style={mergedStyle}
      >
        {children}
      </a>
    );
  }

  const {
    as: _as,
    gap: _gap,
    fullWidth: _fullWidth,
    className: _className,
    style: _style,
    children: _children,
    type,
    ...buttonProps
  } = props;

  return (
    <button
      {...buttonProps}
      type={type ?? "button"}
      className={classes}
      style={mergedStyle}
    >
      {children}
    </button>
  );
}