import * as React from "react";

export type SuccessProps = React.HTMLAttributes<HTMLDivElement>;

export function Success({ className, style, children, ...props }: SuccessProps) {
  return (
    <div
      role="status"
      {...props}
      className={["success-state", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </div>
  );
}
