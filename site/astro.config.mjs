// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";

/** @param {string} path */
const lib = (path) => fileURLToPath(new URL(`../src/${path}`, import.meta.url));

// Static docs for GitHub Pages: https://luarakelly.github.io/intrinsic-ui/
export default defineConfig({
  site: "https://luarakelly.github.io",
  base: "/intrinsic-ui",
  trailingSlash: "ignore",
  integrations: [react(), mdx()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
  vite: {
    resolve: {
      // The docs always show the library's current source, not a published build.
      alias: [
        { find: /^@luarakelly\/intrinsic-ui$/, replacement: lib("index.ts") },
        { find: /^@luarakelly\/intrinsic-ui\/dom$/, replacement: lib("dom/index.ts") },
        { find: /^@luarakelly\/intrinsic-ui\/styles\.css$/, replacement: lib("css/index.css") },
      ],
      dedupe: ["react", "react-dom"],
    },
    server: { fs: { allow: [".."] } },
  },
});
