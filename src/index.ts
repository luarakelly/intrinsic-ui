/**
 * @luarakelly/intrinsic-ui
 *
 * Layers, each importing only from the one below:
 *   css tokens → primitives → semantic wrappers → patterns
 *
 * Remember to load the styles once in your app:
 *   import "@luarakelly/intrinsic-ui/styles.css";
 */

/* ─── Tokens & utilities ─────────────────────────────── */
export * from "./types/cssTokens";
export { space, minWidth } from "./utils/cssTokensResolver";
export * from "./utils/portal";
export { mergeRefs } from "./utils/mergeRefs";

/* ─── Primitives: layout ─────────────────────────────── */
export * from "./primitives/layout/Flex";
export * from "./primitives/layout/Stack";
export * from "./primitives/layout/Grid";
export * from "./primitives/layout/Container";

/* ─── Primitives: content & inputs ───────────────────── */
export * from "./primitives/typography/Text";
export * from "./primitives/media/Image";
export * from "./primitives/inputs/Button";
export * from "./primitives/inputs/Input";
export * from "./primitives/inputs/Textarea";
export * from "./primitives/inputs/Select";

/* ─── Primitives: feedback ───────────────────────────── */
export * from "./primitives/feedback/Empty";
// Exported as ErrorState so it never shadows the global Error constructor.
export { Error as ErrorState, type ErrorProps as ErrorStateProps } from "./primitives/feedback/Error";
export * from "./primitives/feedback/Loader";
export * from "./primitives/feedback/ProgressBar";
export * from "./primitives/feedback/Success";
export * from "./primitives/feedback/Toast";

/* ─── Slots ──────────────────────────────────────────── */
export * from "./slots/RowLeft";
export * from "./slots/RowCenter";
export * from "./slots/RowRight";
export * from "./slots/ColumnTop";
export * from "./slots/ColumnCenter";
export * from "./slots/ColumnBottom";

/* ─── Semantic wrappers ──────────────────────────────── */
export * from "./semantic-wrappers/AppShell";
export * from "./semantic-wrappers/PageShell";
export * from "./semantic-wrappers/Header";
export * from "./semantic-wrappers/Footer";
export * from "./semantic-wrappers/Hero";
export * from "./semantic-wrappers/Section";
export * from "./semantic-wrappers/Article";
export * from "./semantic-wrappers/Aside";
export * from "./semantic-wrappers/Card";
export * from "./semantic-wrappers/Collection";
export * from "./semantic-wrappers/List";
export * from "./semantic-wrappers/Navigation";
export * from "./semantic-wrappers/Steps";
export * from "./semantic-wrappers/FormField";

/* ─── Patterns ───────────────────────────────────────── */
export * from "./patterns/static/StepItem";
export * from "./patterns/interactive/FloatingCore";
export * from "./patterns/interactive/Dropdown";
export * from "./patterns/interactive/Pagination";
export * from "./patterns/interactive/TableOfContents";

/* ─── Hooks ──────────────────────────────────────────── */
export * from "./patterns/hooks/useToggle";
export * from "./patterns/hooks/useClickOutside";
export * from "./patterns/hooks/useEscapeKey";
export * from "./patterns/hooks/useFloatingPosition";
export * from "./patterns/hooks/useFetch";
export * from "./patterns/hooks/useSearch";
export * from "./patterns/hooks/useFilter";
export * from "./patterns/hooks/useSort";
export * from "./patterns/hooks/usePagination";
export * from "./patterns/hooks/useResetOn";
export * from "./patterns/hooks/useReturn";
export * from "./patterns/hooks/useElementSize";
export * from "./patterns/hooks/useHideOnScroll";
export * from "./patterns/hooks/useScrollSpy";
export * from "./patterns/hooks/useInstallPWA";
export * from "./patterns/hooks/useHookCollection";
export {
  readPath,
  searchItems,
  filterItems,
  sortItems,
  compareValues,
  pageItems,
} from "./patterns/hooks/listOps";
