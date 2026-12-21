import { useCallback, useEffect, useState } from "react";

import {
  captureInstallPrompt,
  getInstallStatus,
  isStandalone,
  promptInstall,
  watchInstallStatus,
  type InstallStatus,
} from "../../dom/install";

/**
 * Whether and how the site can be installed as an app (PWA), and a function to install it.
 *
 * - `status`: "prompt" (one-click install available), "ios" (Share → Add to Home Screen),
 *   "manual" (from the browser's menu) or "installed".
 * - `install()`: opens the browser's prompt; resolves "accepted", "dismissed" or "unavailable".
 * - `isStandalone`: already running as the installed app.
 *
 * The browser's prompt often fires before React loads: also put `installPromptScript`
 * (from "@luarakelly/intrinsic-ui/dom") in an inline <script> in the <head>.
 *
 * @example
 * const { status, install } = useInstallPWA();
 * if (status === "prompt") return <Button onClick={install}>Install the app</Button>;
 */
export function useInstallPWA() {
  // "manual" until mounted, so server and first client render match
  const [status, setStatus] = useState<InstallStatus>("manual");
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    setStandalone(isStandalone());
    const stopCapture = captureInstallPrompt(); // in case the <head> script is missing
    const stopWatch = watchInstallStatus(setStatus);
    return () => {
      stopCapture();
      stopWatch();
    };
  }, []);

  const install = useCallback(async () => {
    const outcome = await promptInstall();
    if (outcome === "accepted") setStatus("installed");
    // a prompt works once: after a dismissal, fall back to the menu instructions
    else if (outcome === "dismissed") setStatus(getInstallStatus());
    return outcome;
  }, []);

  return { status, install, isStandalone: standalone };
}
