import * as React from "react";

import { Stack, type StackProps } from "../primitives/layout/Stack";

export type StepsProps =
  StackProps & {
    connector?: React.ReactNode;
    connectorClassName?: string;
  };

export function Steps({
  direction,
  gap,
  connector,
  connectorClassName,
  children,
  className,
  ...props
}: StepsProps) {
  const items = React.Children.toArray(children);

  return (
    <Stack
      as="ol"
      direction={direction}
      gap={gap}
      // a column with no gap by default, from :where(.steps), so your classes win
      className={["steps", className].filter(Boolean).join(" ")}
      {...props}
    >
      {items.map((child, index) => {
        if (!React.isValidElement(child)) {
          return child;
        }

        const isLast =
          index === items.length - 1;

        return React.cloneElement(
          child as React.ReactElement<any>,
          {
            isLast,
            direction: direction ?? "column",
            connector,
            connectorClassName,
          }
        );
      })}
    </Stack>
  );
}