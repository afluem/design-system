import { Menu } from "@base-ui/react/menu";
import type * as React from "react";
import { Icon } from "../internal/icon";
import { Kbd } from "../kbd/kbd";
import { ariaKeyShortcuts, keyLabels } from "../shortcuts/keys";
import { useShortcut, useShortcuts } from "../shortcuts/shortcuts";

export interface ShellPage {
  id: string;
  label: string;
  href: string;
  /** The letter after G, unique across both views. */
  key: string;
  icon?: React.ReactNode;
  /** Shown at the end of the row; hidden at 0. */
  count?: number;
}

export interface ShellView {
  id: string;
  label: string;
  icon?: React.ReactNode;
  density: "comfortable" | "dense";
  /** Pages in sidebar order; "separator" draws the line between groups. */
  pages: (ShellPage | "separator")[];
}

export interface LinkRenderProps {
  href: string;
  className?: string;
  "aria-current"?: "page";
  "aria-keyshortcuts"?: string;
  children: React.ReactNode;
}

export interface AppShellProps {
  workspace: { name: string; initials: string };
  user: { name: string; email: string };
  views: ShellView[];
  /** The view and page shown now. */
  view: string;
  page: string;
  settingsHref: string;
  /** Client navigation; defaults to a full page load. */
  onNavigate?: (href: string) => void;
  /** Your router's link; defaults to `<a>`. */
  renderLink?: (props: LinkRenderProps) => React.ReactElement;
  onOpenCommandMenu: () => void;
  onLogOut: () => void;
  /** Bottom of the sidebar, such as the instance health in Infrastructure. */
  sidebarFooter?: React.ReactNode;
  children: React.ReactNode;
}

const pagesOf = (view: ShellView) => view.pages.filter((p): p is ShellPage => p !== "separator");

function PageShortcut({ page, navigate }: { page: ShellPage; navigate: (href: string) => void }) {
  useShortcut({
    keys: `g ${page.key}`,
    description: `Go to ${page.label}`,
    group: "Go to",
    hint: page.label,
    run: () => navigate(page.href),
  });
  return null;
}

function SettingsShortcut({ href, navigate }: { href: string; navigate: (href: string) => void }) {
  useShortcut({
    keys: "g s",
    description: "Go to Settings",
    group: "Go to",
    hint: "Settings",
    run: () => navigate(href),
  });
  return null;
}

export function AppShell({
  workspace,
  user,
  views,
  view,
  page,
  settingsHref,
  onNavigate,
  renderLink = (props) => <a {...props} />,
  onOpenCommandMenu,
  onLogOut,
  sidebarFooter,
  children,
}: AppShellProps) {
  const { openHelp } = useShortcuts();
  const navigate = onNavigate ?? ((href: string) => window.location.assign(href));
  const current = views.find((v) => v.id === view) ?? views[0];
  if (!current) throw new Error("AppShell needs at least one view.");

  return (
    <div className="af-shell" data-density={current.density}>
      {views
        .flatMap((v) => pagesOf(v))
        .map((p) => (
          <PageShortcut key={p.id} page={p} navigate={navigate} />
        ))}
      <SettingsShortcut href={settingsHref} navigate={navigate} />
      <aside className="af-sidebar">
        <Menu.Root>
          <Menu.Trigger className="af-view-switch">
            <span className="af-initials" aria-hidden="true">
              {workspace.initials}
            </span>
            <span>
              <b>{workspace.name}</b>
              <small>{current.label}</small>
            </span>
            <Icon name="updown" />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={4} align="start" style={{ zIndex: 55 }}>
              <Menu.Popup className="af-menu">
                <div className="af-menu-user">
                  <b style={{ fontWeight: 500 }}>{user.name}</b>
                  <span>{user.email}</span>
                </div>
                <Menu.Separator render={<hr />} />
                <Menu.Group>
                  <Menu.GroupLabel render={<small />}>View</Menu.GroupLabel>
                  <Menu.RadioGroup
                    value={current.id}
                    onValueChange={(id) => {
                      const target = views.find((v) => v.id === id);
                      const first = target ? pagesOf(target)[0] : undefined;
                      if (first) navigate(first.href);
                    }}
                  >
                    {views.map((v) => {
                      const first = pagesOf(v)[0];
                      return (
                        <Menu.RadioItem key={v.id} value={v.id} className="af-menu-item">
                          {v.icon}
                          {v.label}
                          <span>{first ? <Kbd keys={keyLabels(`g ${first.key}`)} /> : null}</span>
                        </Menu.RadioItem>
                      );
                    })}
                  </Menu.RadioGroup>
                </Menu.Group>
                <Menu.Separator render={<hr />} />
                <Menu.Item className="af-menu-item" onClick={() => navigate(settingsHref)}>
                  Settings
                  <span>
                    <Kbd keys={["G", "S"]} />
                  </span>
                </Menu.Item>
                <Menu.Item className="af-menu-item" onClick={onOpenCommandMenu}>
                  Command menu
                  <span>
                    <Kbd keys={keyLabels("mod+k")} />
                  </span>
                </Menu.Item>
                <Menu.Item className="af-menu-item" onClick={openHelp}>
                  Keyboard shortcuts
                  <span>
                    <Kbd keys="?" />
                  </span>
                </Menu.Item>
                <Menu.Separator render={<hr />} />
                <Menu.Item className="af-menu-item" onClick={onLogOut}>
                  Log out
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <nav className="af-nav" aria-label={current.label}>
          {current.pages.map((p, index) =>
            p === "separator" ? (
              <hr
                key={`separator-after-${(current.pages[index - 1] as ShellPage | undefined)?.id ?? "start"}`}
              />
            ) : (
              <NavLink key={p.id} page={p} current={p.id === page} renderLink={renderLink} />
            ),
          )}
        </nav>
        {sidebarFooter}
      </aside>
      <main className="af-content" style={{ position: "relative" }}>
        {children}
      </main>
    </div>
  );
}

function NavLink({
  page,
  current,
  renderLink,
}: {
  page: ShellPage;
  current: boolean;
  renderLink: (props: LinkRenderProps) => React.ReactElement;
}) {
  return renderLink({
    href: page.href,
    "aria-current": current ? "page" : undefined,
    "aria-keyshortcuts": ariaKeyShortcuts(`g ${page.key}`),
    children: (
      <>
        {page.icon}
        {page.label}
        {page.count ? <span className="af-count">{page.count}</span> : null}
      </>
    ),
  });
}
