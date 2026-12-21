import * as React from "react";

export type SelectProps = React.ComponentPropsWithoutRef<"select">;

/**
 * A bare, full-width select: no look of its own. The reset removes the native arrow,
 * so draw your own (a background image or an icon next to it). Forwards its ref.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, ...props },
  ref,
) {
  return <select ref={ref} className={["w-full", "min-w-0", className].filter(Boolean).join(" ")} {...props} />;
});
