import * as React from "react";

export type InputProps = React.ComponentPropsWithoutRef<"input">;

/** A bare, full-width input: no look of its own. Forwards its ref. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref,
) {
  return <input ref={ref} className={["w-full", "min-w-0", className].filter(Boolean).join(" ")} {...props} />;
});
