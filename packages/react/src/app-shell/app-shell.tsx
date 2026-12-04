"use client";

import { Menu } from "@base-ui/react/menu";
import type * as React from "react";
import { Fragment, useState } from "react";
import { Icon } from "../internal/icon.tsx";
import { ShellFrame, useRail } from "../internal/shell-frame.tsx";
import { Kbd } from "../kbd/kbd.tsx";
import { LinkProvider, type RenderLink, useLink } from "../link/link.tsx";
import { useShortcut, useShortcuts } from "../shortcuts/shortcuts.tsx";
import { NavHighlight } from "./nav-highlight.tsx";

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

/** The name of the group of pages that follows it in the sidebar. */
export interface ShellGroup {
  group: string;
}

export interface ShellView {
  id: string;
  label: string;
  icon?: React.ReactNode;
  density: "comfortable" | "dense";
  /** Pages in sidebar order; a `{ group }` names the pages after it, "separator" draws a line instead. */
  pages: (ShellPage | ShellGroup | "separator")[];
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
  /** Your router's link, for the sidebar and every list inside the shell; defaults to `<a>`. */
  renderLink?: RenderLink;
  onOpenCommandMenu: () => void;
  onLogOut: () => void;
  /** Bottom of the sidebar, such as the instance health in Infrastructure. */
  sidebarFooter?: React.ReactNode;
  children: React.ReactNode;
}

const isPage = (p: ShellView["pages"][number]): p is ShellPage =>
  p !== "separator" && !("group" in p);

const pagesOf = (view: ShellView) => view.pages.filter(isPage);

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

interface SidebarProps
  extends Pick<
    AppShellProps,
    | "workspace"
    | "user"
    | "views"
    | "page"
    | "settingsHref"
    | "onOpenCommandMenu"
    | "onLogOut"
    | "sidebarFooter"
  > {
  current: ShellView;
  navigate: (href: string) => void;
}

function Sidebar({
  workspace,
  user,
  views,
  current,
  page,
  settingsHref,
  navigate,
  onOpenCommandMenu,
  onLogOut,
  sidebarFooter,
}: SidebarProps) {
  const { openHelp } = useShortcuts();
  const link = useLink();
  const rail = useRail();
  return (
    <>
      <div className="af-sidebar-head">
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
            <Menu.Positioner sideOffset={4} align="start" className="af-menu-positioner">
              <Menu.Popup className="af-menu">
                <div className="af-menu-user">
                  <b>{user.name}</b>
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
                        <Menu.RadioItem
                          key={v.id}
                          value={v.id}
                          className="af-menu-item"
                          closeOnClick
                        >
                          {v.icon}
                          {v.label}
                          <span>{first ? <Kbd shortcut={`g ${first.key}`} /> : null}</span>
                        </Menu.RadioItem>
                      );
                    })}
                  </Menu.RadioGroup>
                </Menu.Group>
                <Menu.Separator render={<hr />} />
                <Menu.Item className="af-menu-item" onClick={() => navigate(settingsHref)}>
                  Settings
                  <span>
                    <Kbd shortcut="g s" />
                  </span>
                </Menu.Item>
                <Menu.Item className="af-menu-item" onClick={onOpenCommandMenu}>
                  Command menu
                  <span>
                    <Kbd shortcut="mod+k" />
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
        {rail ? (
          <button
            type="button"
            className="af-rail-toggle"
            aria-label={rail.rail ? "Unfold the sidebar" : "Fold the sidebar"}
            aria-pressed={rail.rail}
            title={rail.rail ? "Unfold the sidebar  [" : "Fold the sidebar  ["}
            onClick={rail.toggle}
          >
            <Icon name="sidebar" />
          </button>
        ) : null}
      </div>
      <button type="button" className="af-jump" onClick={onOpenCommandMenu}>
        <Icon name="search" />
        <span>Search or jump to…</span>
        <Kbd shortcut="mod+k" />
      </button>
      <nav className="af-nav" aria-label={current.label}>
        <NavHighlight />
        {current.pages.map((p, index) => {
          if (p === "separator") {
            const before = current.pages[index - 1];
            return <hr key={`separator-after-${before && isPage(before) ? before.id : index}`} />;
          }
          if (!isPage(p)) return <small key={`group-${p.group}`}>{p.group}</small>;
          return (
            <Fragment key={p.id}>
              {link({
                href: p.href,
                "aria-current": p.id === page ? "page" : undefined,
                "aria-label": rail?.rail ? p.label : undefined,
                title: rail?.rail ? p.label : undefined,
                children: (
                  <>
                    {p.icon}
                    <span className="af-nav-label">{p.label}</span>
                    {p.count ? <span className="af-count">{p.count}</span> : null}
                    <span className="af-nav-key">
                      <Kbd shortcut={`g ${p.key}`} />
                    </span>
                  </>
                ),
              })}
            </Fragment>
          );
        })}
      </nav>
      {sidebarFooter}
    </>
  );
}

/**
 * The console frame: a skip link, the sidebar of the current view (a drawer under 1000px),
 * the G key of every page in both views, and the content.
 */
export function AppShell({ renderLink, children, onNavigate, ...props }: AppShellProps) {
  const inherited = useLink();
  const [drawer, setDrawer] = useState(false);
  const { views, view, settingsHref, workspace } = props;
  const current = views.find((v) => v.id === view) ?? views[0];
  if (!current) throw new Error("AppShell needs at least one view.");
  const navigate = (href: string) => {
    setDrawer(false);
    if (onNavigate) onNavigate(href);
    else window.location.assign(href);
  };

  return (
    <LinkProvider render={renderLink ?? inherited}>
      <ShellFrame
        density={current.density}
        name={workspace.name}
        area={current.label}
        sidebar={<Sidebar {...props} current={current} navigate={navigate} />}
        shortcuts={
          <>
            {views
              .flatMap((v) => pagesOf(v))
              .map((p) => (
                <PageShortcut key={p.id} page={p} navigate={navigate} />
              ))}
            <SettingsShortcut href={settingsHref} navigate={navigate} />
          </>
        }
        drawer={drawer}
        onDrawerChange={setDrawer}
      >
        {children}
      </ShellFrame>
    </LinkProvider>
  );
}
