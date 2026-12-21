import * as React from "react";

export type ErrorProps = React.HTMLAttributes<HTMLDivElement>;

export function Error({ className, style, children, ...props }: ErrorProps) {
  return (
    <div
      role="alert"
      {...props}
      className={["error-state", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </div>
  );
}
