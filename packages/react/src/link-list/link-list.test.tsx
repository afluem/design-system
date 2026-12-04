import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LinkProvider } from "../link/index.ts";
import { ShortcutsProvider } from "../shortcuts/shortcuts.tsx";
import { LinkList } from "./index.ts";

describe("LinkList", () => {
  it("makes each row one link through the app's router, with its line and end", () => {
    render(
      <LinkProvider render={(props) => <a data-router="" {...props} />}>
        <LinkList
          label="Domains"
          rows={[
            { id: "a", href: "/domains/a", title: "example.com", mono: true, end: "Failing" },
            { id: "b", href: "/domains/b", title: "example.net", detail: "Checked 14:02 UTC" },
          ]}
          footer="2 of 2"
        />
      </LinkProvider>,
    );
    const list = screen.getByRole("list", { name: "Domains" });
    const links = screen.getAllByRole("link");
    expect(links.map((l) => [l.getAttribute("href"), l.hasAttribute("data-router")])).toEqual([
      ["/domains/a", true],
      ["/domains/b", true],
    ]);
    expect(links[0]?.textContent).toBe("example.comFailing");
    expect(links[0]?.querySelector(".af-mono")).toBeTruthy();
    expect(links[1]?.textContent).toContain("Checked 14:02 UTC");
    expect(list.querySelector(".af-link-list-foot")?.textContent).toBe("2 of 2");
  });

  const ROWS = [
    { id: "a", href: "/m/a", title: "ole@example.com" },
    { id: "b", href: "/m/b", title: "marta@example.org" },
    { id: "c", href: "/m/c", title: "noor@example.org" },
  ];

  it("moves through its rows with J and K when it holds the navigation", () => {
    render(
      <ShortcutsProvider defaultEnabled>
        <LinkList label="Messages" rows={ROWS} navigation />
      </ShortcutsProvider>,
    );
    const links = screen.getAllByRole("link");
    fireEvent.keyDown(document.body, { key: "j" });
    expect(document.activeElement).toBe(links[0]);
    fireEvent.keyDown(document.body, { key: "j" });
    fireEvent.keyDown(document.body, { key: "j" });
    expect(document.activeElement).toBe(links[2]);
    fireEvent.keyDown(document.body, { key: "k" });
    expect(document.activeElement).toBe(links[1]);
  });

  it("asks for a preview on Space, marks the peeked row and follows J and K while one is open", () => {
    const onPeek = vi.fn();
    const { rerender } = render(
      <ShortcutsProvider defaultEnabled>
        <LinkList label="Messages" rows={ROWS} navigation onPeek={onPeek} />
      </ShortcutsProvider>,
    );
    const links = screen.getAllByRole("link");
    links[0]?.focus();
    fireEvent.keyDown(links[0] as HTMLElement, { key: " " });
    expect(onPeek).toHaveBeenLastCalledWith("a");
    rerender(
      <ShortcutsProvider defaultEnabled>
        <LinkList label="Messages" rows={ROWS} navigation onPeek={onPeek} peeked="a" />
      </ShortcutsProvider>,
    );
    expect(links[0]?.getAttribute("aria-current")).toBe("true");
    fireEvent.keyDown(document.body, { key: "j" });
    expect(onPeek).toHaveBeenLastCalledWith("b");
  });
});
