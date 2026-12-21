import * as React from "react";

export type EmptyProps = React.HTMLAttributes<HTMLDivElement>;

export function Empty({ className, style, children, ...props }: EmptyProps) {
  return (
    <div
      {...props}
      className={["empty-state", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </div>
  );
}
