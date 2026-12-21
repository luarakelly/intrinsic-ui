import * as React from "react";

import { Stack, type StackProps } from "../primitives/layout/Stack";
import { observeSize } from "../dom/size";
import { hideOnScroll as watchHideOnScroll } from "../dom/scroll";
import { mergeRefs } from "../utils/mergeRefs";

export type HeaderProps = Omit<StackProps, "sticky"> & {
  /**
   * Sticks to the top of the page, and publishes its height as --sticky-top on <html>,
   * so `<Stack sticky>` / `<Aside sticky>` elements stick just under it.
   */
  sticky?: boolean;
  /** Slides away while scrolling down and comes back on scroll up (or on keyboard focus). */
  hideOnScroll?: boolean;
};

export const Header = React.forwardRef(function Header(
  { sticky, hideOnScroll, className, ...props }: HeaderProps,
  ref: React.ForwardedRef<HTMLElement>,
) {
  const own = React.useRef<HTMLElement | null>(null);
  const setRefs = React.useMemo(() => mergeRefs(own, ref), [ref]);
  const [hidden, setHidden] = React.useState(false);

  React.useEffect(() => {
    const element = own.current;
    if (!element || (!sticky && !hideOnScroll)) return;

    const root = document.documentElement;
    let height = 0;
    let isHidden = false;
    // while the header is away, things stuck under it move up to the top
    const publish = () => {
      if (sticky) root.style.setProperty("--sticky-top", isHidden ? "0px" : `${height}px`);
    };

    const stopSize = observeSize(element, (size) => {
      height = size.height;
      publish();
    });
    const stopScroll = hideOnScroll
      ? watchHideOnScroll(
          (next) => {
            isHidden = next;
            setHidden(next);
            publish();
          },
          { offset: () => height },
        )
      : () => {};

    return () => {
      stopSize();
      stopScroll();
      setHidden(false);
      if (sticky) root.style.removeProperty("--sticky-top");
    };
  }, [sticky, hideOnScroll]);

  return (
    <Stack
      as="header"
      fullWidth
      ref={setRefs}
      sticky={sticky ? "0" : undefined}
      data-hidden={hideOnScroll ? hidden : undefined}
      className={[hideOnScroll && "hides-on-scroll", className].filter(Boolean).join(" ") || undefined}
      {...props}
    />
  );
}) as (props: HeaderProps) => React.ReactElement | null;
