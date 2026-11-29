import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Dialog } from "../dialog/index.ts";
import { ShortcutsProvider } from "../shortcuts/shortcuts.tsx";
import { type SettingsGroup, SettingsShell } from "./settings-shell.tsx";

const GROUPS: SettingsGroup[] = [
  { label: "Workspace", pages: [{ id: "members", label: "Members", href: "/settings/members" }] },
  { label: "Developers", pages: [{ id: "keys", label: "API keys", href: "/settings/keys" }] },
];

const shell = (onNavigate = vi.fn(), children: React.ReactNode = <p>content</p>) => (
  <ShortcutsProvider defaultEnabled>
    <SettingsShell
      workspace={{ name: "Acme" }}
      groups={GROUPS}
      page="keys"
      backHref="/journeys/home"
      onNavigate={onNavigate}
    >
      {children}
    </SettingsShell>
  </ShortcutsProvider>
);

describe("SettingsShell", () => {
  it("offers the way back first and marks the current page", () => {
    render(shell());
    const links = screen.getByRole("navigation", { name: "Settings" }).querySelectorAll("a");
    expect(links[0]?.textContent).toBe("Back to app");
    expect(links[0]?.getAttribute("href")).toBe("/journeys/home");
    expect(screen.getByRole("link", { name: "API keys" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(screen.getByRole("link", { name: "Members" }).hasAttribute("aria-current")).toBe(false);
  });

  it("returns to the app on Escape", () => {
    const onNavigate = vi.fn();
    render(shell(onNavigate));
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onNavigate).toHaveBeenCalledWith("/journeys/home");
  });

  it("leaves Escape to an open dialog and to a text field", async () => {
    const onNavigate = vi.fn();
    render(
      shell(
        onNavigate,
        <>
          <input aria-label="Workspace name" />
          <Dialog.Root open>
            <Dialog.Popup>
              <Dialog.Title>Remove member</Dialog.Title>
            </Dialog.Popup>
          </Dialog.Root>
        </>,
      ),
    );
    await screen.findByRole("dialog");
    fireEvent.keyDown(document.body, { key: "Escape" });
    fireEvent.keyDown(screen.getByRole("textbox", { hidden: true }), { key: "Escape" });
    expect(onNavigate).not.toHaveBeenCalled();
  });
});
