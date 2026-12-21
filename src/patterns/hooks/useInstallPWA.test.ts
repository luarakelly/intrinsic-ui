import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";

import { useInstallPWA } from "./useInstallPWA";
import { installPromptScript } from "../../dom/install";

function fakePrompt(outcome: "accepted" | "dismissed") {
  const event = new Event("beforeinstallprompt", { cancelable: true }) as Event & Record<string, unknown>;
  event.prompt = vi.fn(async () => {});
  event.userChoice = Promise.resolve({ outcome });
  return event;
}

afterEach(() => {
  (window as unknown as Record<string, unknown>).__installPrompt = null;
});

describe("useInstallPWA", () => {
  it("is manual until the browser offers a prompt", async () => {
    const { result } = renderHook(() => useInstallPWA());
    expect(result.current.status).toBe("manual");

    const event = fakePrompt("accepted");
    act(() => {
      window.dispatchEvent(event);
    });
    await waitFor(() => expect(result.current.status).toBe("prompt"));
    expect(event.defaultPrevented).toBe(true);

    let outcome = "";
    await act(async () => {
      outcome = await result.current.install();
    });
    expect(outcome).toBe("accepted");
    expect(event.prompt).toHaveBeenCalled();
    expect(result.current.status).toBe("installed");
  });

  it("reports unavailable when there is no prompt", async () => {
    const { result } = renderHook(() => useInstallPWA());
    let outcome = "";
    await act(async () => {
      outcome = await result.current.install();
    });
    expect(outcome).toBe("unavailable");
  });

  it("ships the head script as valid JavaScript", () => {
    expect(() => new Function(installPromptScript)).not.toThrow();
  });
});
