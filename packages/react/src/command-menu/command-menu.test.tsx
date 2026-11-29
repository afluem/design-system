import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ShortcutsProvider } from "../shortcuts/shortcuts";
import { type CommandItem, CommandMenu, filterCommands } from "./command-menu";

const items = (onSelect = vi.fn()): CommandItem[] => [
  { id: "j1", label: "Welcome series", group: "Journeys", onSelect },
  { id: "t1", label: "Welcome to Acme", group: "Templates", onSelect },
  {
    id: "m1",
    label: "Invoice 2026-1184",
    group: "Messages, Infrastructure",
    keywords: ["ops@example.net"],
    onSelect,
  },
];

describe("CommandMenu", () => {
  it("matches every word in any order, keywords included", () => {
    expect(filterCommands(items(), "series welcome").map((i) => i.id)).toEqual(["j1"]);
    expect(filterCommands(items(), "ops@example").map((i) => i.id)).toEqual(["m1"]);
    expect(filterCommands(items(), "").length).toBe(3);
  });

  it("opens with Ctrl K and runs the option chosen with the arrows", async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(
      <ShortcutsProvider defaultEnabled>
        <CommandMenu items={items(onSelect)} />
      </ShortcutsProvider>,
    );
    fireEvent.keyDown(document.body, { key: "k", ctrlKey: true });
    const input = await screen.findByRole("combobox", { name: "Search commands" });
    await user.type(input, "welcome");
    expect(screen.getAllByRole("option")).toHaveLength(2);
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("says when nothing matches", async () => {
    const user = userEvent.setup();
    render(
      <ShortcutsProvider defaultEnabled>
        <CommandMenu items={items()} open />
      </ShortcutsProvider>,
    );
    await user.type(await screen.findByRole("combobox"), "zzz");
    expect(screen.getByText("No results")).toBeTruthy();
  });
});
