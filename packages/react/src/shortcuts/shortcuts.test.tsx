import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ShortcutsProvider, useShortcut } from "./shortcuts";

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
});
