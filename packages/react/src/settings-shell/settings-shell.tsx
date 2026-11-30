"use client";

import type * as React from "react";
import { Fragment, useState } from "react";
import { NavHighlight } from "../app-shell/nav-highlight.tsx";
import { Icon } from "../internal/icon.tsx";
import { ShellFrame } from "../internal/shell-frame.tsx";
import { LinkProvider, type RenderLink, useLink } from "../link/link.tsx";
import { useShortcut } from "../shortcuts/shortcuts.tsx";

export interface SettingsPage {
  id: string;
  label: string;
  href: string;
  icon?: React.ReactNode;
}

export interface SettingsGroup {
  /** "Workspace", "Infrastructure", "Developers". */
  label: string;
  pages: SettingsPage[];
}

export interface SettingsShellProps {
  workspace: { name: string };
  groups: SettingsGroup[];
  /** The page shown now. */
  page: string;
  /** Where "Back to app" and Escape return to: the last page outside Settings. */
  backHref: string;
  /** Client navigation; defaults to a full page load. */
  onNavigate?: (href: string) => void;
  /** Your router's link, for the sidebar and every list inside the shell; defaults to `<a>`. */
  renderLink?: RenderLink;
  children: React.ReactNode;
}

function Sidebar({
  groups,
  page,
  backHref,
}: Pick<SettingsShellProps, "groups" | "page" | "backHref">) {
  const link = useLink();
  return (
    <nav className="af-nav" aria-label="Settings">
      <NavHighlight />
      {link({
        href: backHref,
        children: (
          <>
            <Icon name="chevronLeft" />
            Back to app
          </>
        ),
      })}
      {groups.map((group) => (
        <Fragment key={group.label}>
          <small>{group.label}</small>
          {group.pages.map((item) => (
            <Fragment key={item.id}>
              {link({
                href: item.href,
                "aria-current": item.id === page ? "page" : undefined,
                children: (
                  <>
                    {item.icon}
                    {item.label}
                  </>
                ),
              })}
            </Fragment>
          ))}
        </Fragment>
      ))}
    </nav>
  );
}

/**
 * Settings is its own area: a way back to the app, then its pages in named groups.
 * Escape returns to the app when no field, menu or dialog holds it.
 */
export function SettingsShell({
  workspace,
  groups,
  page,
  backHref,
  onNavigate,
  renderLink,
  children,
}: SettingsShellProps) {
  const inherited = useLink();
  const [drawer, setDrawer] = useState(false);
  useShortcut({
    keys: "escape",
    description: "Back to app",
    group: "Settings",
    run: () => {
      if (onNavigate) onNavigate(backHref);
      else window.location.assign(backHref);
    },
  });
  return (
    <LinkProvider render={renderLink ?? inherited}>
      <ShellFrame
        density="comfortable"
        name={workspace.name}
        area="Settings"
        sidebar={<Sidebar groups={groups} page={page} backHref={backHref} />}
        drawer={drawer}
        onDrawerChange={setDrawer}
      >
        {children}
      </ShellFrame>
    </LinkProvider>
  );
}
