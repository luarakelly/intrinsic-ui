import { Grid, type GridProps } from "../primitives/layout/Grid";

export type HeroProps = GridProps;

/**
 * A page's opening <header>: auto-fit columns of at least 20rem, centred, with gap 8 by default,
 * from :where(.hero), so your classes win.
 */
export function Hero({ className, ...props }: HeroProps) {
  return <Grid as="header" className={["hero", className].filter(Boolean).join(" ")} {...props} />;
}