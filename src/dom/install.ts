/** The browser's install prompt event (Chrome, Edge, Android). */
export type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

/**
 * prompt: the browser can install it in one click · ios: Safari on iPhone/iPad, installed from
 * the Share menu · manual: other browsers, installed from their menu · installed: running as
 * the app, or just installed.
 */
export type InstallStatus = "prompt" | "ios" | "manual" | "installed";

/** Fired on window when the install prompt becomes available, and when the app is installed. */
export const INSTALL_AVAILABLE_EVENT = "installprompt:available";
export const INSTALLED_EVENT = "installprompt:installed";

type InstallWindow = Window & { __installPrompt?: InstallPromptEvent | null };
const win = () => window as InstallWindow;

/**
 * Keeps the browser's install prompt for later instead of letting it show (or be lost).
 * The browser fires it early, often before your JavaScript loads: call this as early as
 * possible, or put `installPromptScript` in an inline <script> in the <head>.
 * Returns a function that stops listening.
 */
export function captureInstallPrompt(): () => void {
  const onPrompt = (event: Event) => {
    event.preventDefault();
    win().__installPrompt = event as InstallPromptEvent;
    window.dispatchEvent(new Event(INSTALL_AVAILABLE_EVENT));
  };
  const onInstalled = () => {
    win().__installPrompt = null;
    window.dispatchEvent(new Event(INSTALLED_EVENT));
  };
  window.addEventListener("beforeinstallprompt", onPrompt);
  window.addEventListener("appinstalled", onInstalled);
  return () => {
    window.removeEventListener("beforeinstallprompt", onPrompt);
    window.removeEventListener("appinstalled", onInstalled);
  };
}

/** The same as captureInstallPrompt, as source for an inline <script> in the <head>. */
export const installPromptScript = `window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__installPrompt=e;window.dispatchEvent(new Event("${INSTALL_AVAILABLE_EVENT}"))});window.addEventListener("appinstalled",function(){window.__installPrompt=null;window.dispatchEvent(new Event("${INSTALLED_EVENT}"))});`;

/** Running as an installed app (standalone window, or added to the iOS home screen). */
export function isStandalone(): boolean {
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** iPhone, iPad or iPod (iPadOS reports itself as a Mac with touch). */
export function isIos(): boolean {
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

/** How the site can be installed right now. */
export function getInstallStatus(): InstallStatus {
  if (isStandalone()) return "installed";
  if (win().__installPrompt) return "prompt";
  return isIos() ? "ios" : "manual";
}

/** Opens the browser's install prompt, when there is one. */
export async function promptInstall(): Promise<"accepted" | "dismissed" | "unavailable"> {
  const prompt = win().__installPrompt;
  if (!prompt) return "unavailable";
  await prompt.prompt();
  const { outcome } = await prompt.userChoice;
  // a prompt can only be used once
  win().__installPrompt = null;
  return outcome;
}

/** Calls `onChange` with the install status now and whenever it changes. */
export function watchInstallStatus(onChange: (status: InstallStatus) => void): () => void {
  const sync = () => onChange(getInstallStatus());
  const installed = () => onChange("installed");
  sync();
  window.addEventListener(INSTALL_AVAILABLE_EVENT, sync);
  window.addEventListener(INSTALLED_EVENT, installed);
  return () => {
    window.removeEventListener(INSTALL_AVAILABLE_EVENT, sync);
    window.removeEventListener(INSTALLED_EVENT, installed);
  };
}
