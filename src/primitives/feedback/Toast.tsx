import * as React from "react";

export type ToastProps = React.HTMLAttributes<HTMLDivElement>;

export function Toast({ className, style, children, ...props }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      {...props}
      className={["toast", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </div>
  );
}
