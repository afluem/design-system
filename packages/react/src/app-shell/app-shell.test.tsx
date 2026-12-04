import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { type Column, DataTable } from "../data-table/data-table.tsx";
import { Kbd } from "../kbd/kbd.tsx";
import { ShortcutsProvider } from "../shortcuts/shortcuts.tsx";
import { AppShell, type ShellView } from "./app-shell.tsx";

const VIEWS: ShellView[] = [
  {
    id: "journeys",
    label: "Journeys",
    density: "comfortable",
    pages: [
      { id: "home", label: "Home", href: "/home", key: "h" },
      "separator",
      { id: "review", label: "Review", href: "/review", key: "r", count: 3 },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    density: "dense",
    pages: [
      { group: "Now" },
      { id: "overview", label: "Overview", href: "/overview", key: "o" },
      { group: "Setup" },
      { id: "domains", label: "Domains", href: "/domains", key: "d" },
    ],
  },
];

type Row = { id: string; name: string };
const COLUMNS: Column<Row>[] = [{ id: "name", header: "Journey", cell: (row) => row.name }];

const shell = (
  onNavigate = vi.fn(),
  children: React.ReactNode = <p>content</p>,
  view = "journeys",
  page = "home",
) => (
  <ShortcutsProvider defaultEnabled>
    <AppShell
      workspace={{ name: "Acme", initials: "AC" }}
      user={{ name: "Ana Souza", email: "ana@acme.example" }}
      views={VIEWS}
      view={view}
      page={page}
      settingsHref="/settings"
      onNavigate={onNavigate}
      renderLink={(props) => <a {...props} data-router="" />}
      onOpenCommandMenu={() => {}}
      onLogOut={() => {}}
    >
      {children}
    </AppShell>
  </ShortcutsProvider>
);

describe("AppShell", () => {
  it("names each group of pages above its first page", () => {
    const { container } = render(shell(vi.fn(), <p>content</p>, "infrastructure", "overview"));
    const nav = container.querySelector(".af-nav") as HTMLElement;
    const order = [...nav.querySelectorAll("small, a")].map(
      (el) => `${el.tagName}:${(el.querySelector(".af-nav-label") ?? el).textContent}`,
    );
    expect(order).toEqual(["SMALL:Now", "A:Overview", "SMALL:Setup", "A:Domains"]);
  });

  it("starts with a skip link to the content", () => {
    render(shell());
    const skip = screen.getByRole("link", { name: "Skip to content" });
    const main = screen.getByRole("main");
    expect(skip.getAttribute("href")).toBe(`#${main.id}`);
  });

  it("marks the current page and sets the density of the view", () => {
    const { container } = render(shell());
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: /Review/ }).textContent).toContain("3");
    expect(container.querySelector(".af-shell")?.getAttribute("data-density")).toBe("comfortable");
  });

  it("goes to a page of the other view with its G key", () => {
    const onNavigate = vi.fn();
    render(shell(onNavigate));
    fireEvent.keyDown(document.body, { key: "g" });
    fireEvent.keyDown(document.body, { key: "o" });
    expect(onNavigate).toHaveBeenCalledWith("/overview");
  });

  it("gives its link to the sidebar and to the lists inside it", () => {
    render(
      shell(
        vi.fn(),
        <DataTable
          label="Journeys"
          columns={COLUMNS}
          rows={[{ id: "1", name: "Welcome series" }]}
          rowKey={(row) => row.id}
          rowHref={(row) => `/journeys/${row.id}`}
        />,
      ),
    );
    expect(screen.getByRole("link", { name: "Home" }).hasAttribute("data-router")).toBe(true);
    expect(screen.getByRole("link", { name: "Welcome series" }).hasAttribute("data-router")).toBe(
      true,
    );
  });

  it("opens the navigation in a drawer and closes it on a link", async () => {
    render(shell());
    await userEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const drawer = await screen.findByRole("dialog", { name: "Navigation" });
    const link = drawer.querySelector("nav a");
    expect(link).toBeTruthy();
    fireEvent.click(link as Element);
    await vi.waitFor(() => expect(screen.queryByRole("dialog", { name: "Navigation" })).toBeNull());
  });
});

describe("nav highlight", () => {
  it("shows under the link the pointer is on and leaves with the pointer", () => {
    const { container } = render(shell());
    const nav = container.querySelector(".af-nav") as HTMLElement;
    const highlight = nav.querySelector(".af-nav-highlight") as HTMLElement;
    expect(highlight.getAttribute("aria-hidden")).toBe("true");
    expect(highlight.dataset.visible).toBeUndefined();

    fireEvent.pointerOver(screen.getByRole("link", { name: /Review/ }));
    expect(highlight.dataset.visible).toBe("");

    fireEvent.pointerLeave(nav);
    expect(highlight.dataset.visible).toBeUndefined();
  });

  it("ignores touch, which has no hover", () => {
    const { container } = render(shell());
    const highlight = container.querySelector(".af-nav-highlight") as HTMLElement;
    fireEvent.pointerOver(screen.getByRole("link", { name: /Review/ }), { pointerType: "touch" });
    expect(highlight.dataset.visible).toBeUndefined();
  });
});

describe("server rendering", () => {
  it("renders the shell without a browser", () => {
    const html = renderToString(shell());
    expect(html).toContain("Skip to content");
    expect(html).toContain('aria-current="page"');
  });

  it("renders Ctrl for a chord on the server, whatever the client is", () => {
    expect(renderToString(<Kbd shortcut="mod+k" />)).toContain("Ctrl K");
  });
});
