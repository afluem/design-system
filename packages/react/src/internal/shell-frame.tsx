"use client";

import { Dialog } from "@base-ui/react/dialog";
import type * as React from "react";
import { useId } from "react";
import { Icon } from "./icon.tsx";

export interface ShellFrameProps {
  density: "comfortable" | "dense";
  /** The two words of the top bar under 1000px: the workspace and where the person is. */
  name: React.ReactNode;
  area: React.ReactNode;
  sidebar: React.ReactNode;
  /** Shortcut registrations; they render nothing. */
  shortcuts?: React.ReactNode;
  drawer: boolean;
  onDrawerChange: (open: boolean) => void;
  children: React.ReactNode;
}

/** What every console shell shares: the skip link, the sidebar or its drawer, and the content. */
export function ShellFrame({
  density,
  name,
  area,
  sidebar,
  shortcuts,
  drawer,
  onDrawerChange,
  children,
}: ShellFrameProps) {
  const contentId = useId();
  return (
    <div className="af-shell af-shell--app" data-density={density}>
      <a className="af-skip" href={`#${contentId}`}>
        Skip to content
      </a>
      <div className="af-airmail" aria-hidden="true" />
      {shortcuts}
      <header className="af-topbar">
        <Dialog.Root open={drawer} onOpenChange={onDrawerChange}>
          <Dialog.Trigger className="af-icon-button" aria-label="Open navigation">
            <Icon name="menu" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="af-backdrop" />
            <Dialog.Popup
              className="af-drawer af-sidebar"
              aria-label="Navigation"
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("nav a")) onDrawerChange(false);
              }}
            >
              {sidebar}
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
        <b>{name}</b>
        <span>{area}</span>
      </header>
      <aside className="af-sidebar">{sidebar}</aside>
      <main id={contentId} tabIndex={-1} className="af-content">
        {children}
      </main>
    </div>
  );
}
