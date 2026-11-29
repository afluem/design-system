import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Dialog } from "../dialog/index.ts";
import { SecretDialog } from "../secret-dialog/secret-dialog.tsx";
import { ToastProvider, useToast } from "../toast/toast.tsx";
import { ShortcutsProvider, useShortcut } from "./shortcuts.tsx";

function Probe({
  keys,
  run,
  description = "Go to Home",
}: {
  keys: string;
  run: () => void;
  description?: string;
}) {
  useShortcut({ keys, description, run });
  return null;
}

const press = (key: string, init: KeyboardEventInit = {}, target: Element = document.body) =>
  fireEvent.keyDown(target, { key, ...init });

function FailToast() {
  const toast = useToast();
  return (
    <button
      type="button"
      onClick={() => toast.add({ kind: "fail", title: "Messages did not load." })}
    >
      fail
    </button>
  );
}

afterEach(() => vi.useRealTimers());

describe("shortcuts", () => {
  it("runs a G sequence", () => {
    const run = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="g h" run={run} />
      </ShortcutsProvider>,
    );
    press("g");
    press("h");
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("does not fire while typing in a field", () => {
    const run = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="c" run={run} description="Ask the agent" />
        <input aria-label="Search" />
      </ShortcutsProvider>,
    );
    press("c", {}, screen.getByLabelText("Search"));
    expect(run).not.toHaveBeenCalled();
  });

  it("ignores key repeat and IME composition", () => {
    const run = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="c" run={run} description="Ask the agent" />
      </ShortcutsProvider>,
    );
    press("c", { repeat: true });
    press("c", { isComposing: true });
    expect(run).not.toHaveBeenCalled();
    press("c");
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("cancels a sequence after 1.5 seconds", () => {
    vi.useFakeTimers();
    const run = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="g h" run={run} />
      </ShortcutsProvider>,
    );
    press("g");
    act(() => {
      vi.advanceTimersByTime(1600);
    });
    press("h");
    expect(run).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("shows the G hint after 400ms", () => {
    vi.useFakeTimers();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="g h" run={() => {}} />
      </ShortcutsProvider>,
    );
    press("g");
    act(() => {
      vi.advanceTimersByTime(450);
    });
    expect(screen.getByText("Go to")).toBeTruthy();
    expect(screen.getByText("Home")).toBeTruthy();
    vi.useRealTimers();
  });

  it("keeps Cmd and Ctrl chords when single-key shortcuts are off", () => {
    const single = vi.fn();
    const chord = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled={false}>
        <Probe keys="c" run={single} description="Ask the agent" />
        <Probe keys="mod+k" run={chord} description="Command menu" />
      </ShortcutsProvider>,
    );
    press("c");
    press("k", { ctrlKey: true });
    expect(single).not.toHaveBeenCalled();
    expect(chord).toHaveBeenCalledTimes(1);
  });

  it("opens the shortcuts list with ?", async () => {
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="g h" run={() => {}} />
      </ShortcutsProvider>,
    );
    press("?");
    expect(await screen.findByRole("dialog")).toBeTruthy();
    expect(screen.getByText("Go to Home")).toBeTruthy();
    expect(screen.getByRole("checkbox", { name: /Keyboard shortcuts/ })).toBeTruthy();
  });

  it("does not run single keys while a dialog is open", async () => {
    const run = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="c" run={run} description="Ask the agent" />
        <Dialog.Root open>
          <Dialog.Popup>
            <Dialog.Title>Remove domain</Dialog.Title>
          </Dialog.Popup>
        </Dialog.Root>
      </ShortcutsProvider>,
    );
    await screen.findByRole("dialog");
    press("c");
    expect(run).not.toHaveBeenCalled();
  });

  it("does not run a chord over another dialog", async () => {
    const chord = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="mod+k" run={chord} description="Command menu" />
        <SecretDialog open onOpenChange={() => {}} title="API key created" secret="afl_live_x" />
      </ShortcutsProvider>,
    );
    await screen.findByRole("dialog");
    press("k", { ctrlKey: true });
    expect(chord).not.toHaveBeenCalled();
  });

  it("keeps working while a failure toast is on screen", async () => {
    const run = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <ToastProvider>
          <Probe keys="c" run={run} description="Ask the agent" />
          <FailToast />
        </ToastProvider>
      </ShortcutsProvider>,
    );
    await userEvent.click(screen.getByText("fail"));
    await screen.findAllByText("Messages did not load.");
    press("c");
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("takes only the platform modifier for a chord", () => {
    const chord = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="mod+k" run={chord} description="Command menu" />
      </ShortcutsProvider>,
    );
    press("k", { metaKey: true });
    expect(chord).not.toHaveBeenCalled();
    press("k", { ctrlKey: true });
    expect(chord).toHaveBeenCalledTimes(1);
  });

  it("gives the last mounted shortcut the key when two share it", () => {
    const first = vi.fn();
    const second = vi.fn();
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="c" run={first} description="First" />
        <Probe keys="c" run={second} description="Second" />
      </ShortcutsProvider>,
    );
    press("c");
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("reads the keys aloud in the shortcuts list", async () => {
    render(
      <ShortcutsProvider defaultEnabled>
        <Probe keys="g h" run={() => {}} />
      </ShortcutsProvider>,
    );
    press("?");
    await screen.findByRole("dialog");
    expect(screen.getByText("G then H")).toBeTruthy();
  });
});
