"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Tooltip } from "@base-ui/react/tooltip";
import type * as React from "react";
import { createContext, useContext, useEffect, useId, useState } from "react";
import { useShortcut } from "../shortcuts/shortcuts.tsx";
import { Icon } from "./icon.tsx";

const RAIL_KEY = "af-sidebar-rail";

interface RailContextValue {
  rail: boolean;
  toggle: () => void;
}

const RailContext = createContext<RailContextValue | null>(null);

/** Whether the sidebar sits as a rail of page icons, and the toggle; null outside a shell. */
export const useRail = () => useContext(RailContext);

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

/**
 * What every console shell shares: the skip link, the sidebar or its drawer, and the content.
 * The sidebar folds into a rail of page icons on [ and keeps that choice in localStorage.
 */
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
  const [rail, setRail] = useState(false);
  useEffect(() => {
    try {
      setRail(window.localStorage.getItem(RAIL_KEY) === "1");
    } catch {}
  }, []);
  const toggle = () =>
    setRail((on) => {
      try {
        window.localStorage.setItem(RAIL_KEY, on ? "" : "1");
      } catch {}
      return !on;
    });
  useShortcut({
    keys: "[",
    description: "Fold or unfold the sidebar",
    group: "General",
    run: toggle,
  });
  return (
    <RailContext.Provider value={{ rail, toggle }}>
      <Tooltip.Provider delay={450} timeout={400}>
        <div
          className="af-shell af-shell--app"
          data-density={density}
          data-rail={rail || undefined}
        >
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
                  <RailContext.Provider value={null}>{sidebar}</RailContext.Provider>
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
      </Tooltip.Provider>
    </RailContext.Provider>
  );
}
