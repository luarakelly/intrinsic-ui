import * as React from "react";

export type ImageProps =
  React.ImgHTMLAttributes<HTMLImageElement> & {
    objectFit?: React.CSSProperties["objectFit"];
  };

export function Image({
  objectFit,

  loading = "lazy",
  decoding = "async",

  className,
  style,

  ...props
}: ImageProps) {
  return (
    <img
      {...props}
      loading={loading}
      decoding={decoding}
      // block, never wider than its container, keeping its ratio: from :where(.image) in the
      // styles, so your classes win; objectFit is set inline only when you pass it
      className={["image", className].filter(Boolean).join(" ")}
      style={{
        objectFit,

        ...style,
      }}
    />
  );
}