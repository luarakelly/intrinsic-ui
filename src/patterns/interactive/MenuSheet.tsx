import * as React from "react";

export type MenuSheetProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  /** Whether the sheet is open. Leave it out to let the component hold the state. */
  open?: boolean;
  /** The first state when uncontrolled. Default false. */
  defaultOpen?: boolean;
  /** Called with the new state each time it should open or close. */
  onOpenChange?: (open: boolean) => void;
  /** The button's name for screen readers while the sheet is closed. Default "Open menu". */
  openLabel?: string;
  /** The button's name while the sheet is open. Default "Close menu". */
  closeLabel?: string;
  /** What the button shows while closed. Default: three bars. */
  icon?: React.ReactNode;
  /** What the button shows while open. Default: a cross. */
  closeIcon?: React.ReactNode;
  /** A class for the button, next to `menu-button`. */
  buttonClassName?: string;
  /**
   * The element the sheet hangs from, such as the page header. A press or the focus inside it does
   * not close the sheet, so its other buttons stay usable. Default: only the button and the sheet.
   */
  within?: React.RefObject<HTMLElement | null>;
  /** Close when a link inside the sheet is followed. Default true. */
  closeOnNavigate?: boolean;
  /** The sheet's content, or a function that receives `close`. */
  children?: React.ReactNode | ((close: () => void) => React.ReactNode);
};

function Bars() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function Cross() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/**
 * A menu button and the sheet it opens: a panel that unfolds under the element it hangs from, across
 * its whole width, such as a site's links on a phone.
 *
 * The button says whether the sheet is open (`aria-expanded`, and its name and icon change). The
 * sheet closes with the button, Escape (focus goes back to the button), a press outside, the focus
 * moving on into the page, or a followed link. While closed it is `inert`, so Tab skips it.
 *
 * It knows nothing about screen sizes: hide it where you show the links in other ways, with a class
 * of yours. Its default look comes from `:where(.menu-button)` and `:where(.menu-sheet)` in the
 * styles: the sheet sits under its nearest positioned ancestor (give the header
 * `position: relative` or `sticky`) and unfolds downwards. Any class of yours wins.
 *
 * @example
 * const header = useRef<HTMLElement>(null);
 * <header ref={header} style={{ position: "sticky", top: 0 }}>
 *   <a href="/">Home</a>
 *   <MenuSheet within={header} className="md:hide" buttonClassName="md:hide">
 *     <nav aria-label="Menu">
 *       <a href="/blog">Blog</a>
 *       <a href="/about">About</a>
 *     </nav>
 *   </MenuSheet>
 * </header>
 */
export function MenuSheet({
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  openLabel = "Open menu",
  closeLabel = "Close menu",
  icon = <Bars />,
  closeIcon = <Cross />,
  buttonClassName,
  within,
  closeOnNavigate = true,
  className,
  id,
  onClick,
  children,
  ...props
}: MenuSheetProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = controlled ?? uncontrolled;
  const generated = React.useId();
  const sheetId = id ?? `menu-sheet-${generated.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const button = React.useRef<HTMLButtonElement>(null);
  const sheet = React.useRef<HTMLDivElement>(null);

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlled === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [controlled, onOpenChange],
  );
  const close = React.useCallback(() => setOpen(false), [setOpen]);

  // `inert` keeps a closed sheet out of Tab and screen readers. Set on the element, since React 18
  // does not know the attribute.
  React.useEffect(() => {
    if (sheet.current) sheet.current.inert = !open;
  }, [open]);

  // While open: a press or the focus outside closes it, and Escape closes it and returns to the button.
  React.useEffect(() => {
    if (!open) return;

    const inside = (target: EventTarget | null) => {
      const node = target as Node | null;
      if (!node) return false;
      return [within?.current, button.current, sheet.current].some((el) => el?.contains(node));
    };
    const outside = (event: Event) => {
      if (!inside(event.target)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      button.current?.focus();
    };

    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close, within]);

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    onClick?.(event);
    if (closeOnNavigate && (event.target as Element).closest?.("a[href]")) close();
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        className={["menu-button", buttonClassName].filter(Boolean).join(" ")}
        aria-expanded={open}
        aria-controls={sheetId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
      >
        {open ? closeIcon : icon}
      </button>

      <div
        {...props}
        ref={sheet}
        id={sheetId}
        className={["menu-sheet", className].filter(Boolean).join(" ")}
        data-open={open || undefined}
        onClick={handleClick}
      >
        <div className="menu-sheet-content">{typeof children === "function" ? children(close) : children}</div>
      </div>
    </>
  );
}
