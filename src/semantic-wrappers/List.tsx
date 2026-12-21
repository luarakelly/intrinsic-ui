import { Stack, type StackProps } from "../primitives/layout/Stack";

export type ListProps = StackProps;

/** A list (<ul>) laid out as a Stack: a column with gap 4 by default, from :where(.list). */
export function List({ className, ...props }: ListProps) {
  return <Stack as="ul" className={["list", className].filter(Boolean).join(" ")} {...props} />;
}