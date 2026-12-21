// TODO: add behaviour like active link in the patterns/interactive and reuse it here, aria-current, etc. 
import { Stack, type StackProps } from "../primitives/layout/Stack";

export type NavigationProps = StackProps;

/**
 * A <nav> laid out as a Stack: by default a wrapping row of centred items with gap 4, from
 * :where(.navigation), so your classes win. As a column it does not wrap.
 */
export function Navigation({ direction, wrap, className, ...props }: NavigationProps) {
  return (
    <Stack
      as="nav"
      direction={direction}
      wrap={wrap ?? (direction === "column" ? "nowrap" : undefined)}
      className={["navigation", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}