/** Prefix a site path with the GitHub Pages base ("/intrinsic-ui"). */
export function url(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const GITHUB = "https://github.com/luarakelly/intrinsic-ui";

/** Until the package is on npm, releases are installed from GitHub Releases. */
export function releaseUrl(version: string): string {
  return `${GITHUB}/releases/download/v${version}/luarakelly-intrinsic-ui-${version}.tgz`;
}

export const NAV = [
  {
    title: "Getting started",
    items: [
      { href: "/getting-started", label: "Installation" },
      { href: "/concepts", label: "Concepts" },
      { href: "/tokens", label: "Tokens & theming" },
    ],
  },
  {
    title: "Components",
    items: [
      { href: "/primitives", label: "Primitives" },
      { href: "/slots", label: "Slots" },
      { href: "/semantic-wrappers", label: "Semantic wrappers" },
      { href: "/patterns", label: "Patterns" },
      { href: "/hooks", label: "Hooks" },
    ],
  },
  {
    title: "Try it",
    items: [{ href: "/playground", label: "Playground" }],
  },
];
