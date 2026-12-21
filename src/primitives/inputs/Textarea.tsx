import * as React from "react";

export type TextareaProps = React.ComponentPropsWithoutRef<"textarea">;

/** A bare, full-width textarea: no look of its own. Forwards its ref. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, ...props },
  ref,
) {
  return <textarea ref={ref} className={["w-full", "min-w-0", className].filter(Boolean).join(" ")} {...props} />;
});
