import * as React from "react";

import { Stack, type StackProps } from "../primitives/layout/Stack";

export type AsideProps = StackProps;

/**
 * Side content. `sticky` keeps it in view while the page scrolls: just under a sticky
 * Header by default, or at the distance you give (`sticky="2rem"`).
 */
export const Aside = React.forwardRef(function Aside(
  props: AsideProps,
  ref: React.ForwardedRef<HTMLElement>,
) {
  return <Stack as="aside" ref={ref} {...props} />;
}) as (props: AsideProps) => React.ReactElement | null;
