import { cpSync } from "node:fs";
import { defineConfig } from "tsup";

export default defineConfig({
  // index: the React components and hooks; dom: the same behaviours without React
  entry: { index: "src/index.ts", dom: "src/dom/index.ts" },
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  target: "es2022",
  external: ["react", "react-dom", "react/jsx-runtime"],
  // The components use hooks and browser APIs: mark the bundle as client code
  // so React Server Component frameworks (Next.js app router) accept it.
  banner: { js: '"use client";' },
  // Ship the CSS as plain files; index.css @imports the rest relatively.
  onSuccess: async () => {
    cpSync("src/css", "dist/css", { recursive: true });
  },
});
