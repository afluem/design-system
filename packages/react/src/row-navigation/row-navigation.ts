"use client";

import type * as React from "react";
import { useShortcut } from "../shortcuts/shortcuts.tsx";

const ROWS = "a.af-rowlink, a.af-link-row";

/**
 * J and K move the keyboard focus through the row links of a list: the `.af-rowlink` of a
 * `DataTable` row, wherever in the row the focus is, or the rows of a `LinkList`. Enter opens
 * the focused row because the focus sits on its real link. `onMove` hears each row reached.
 */
export function useRowNavigation(
  container: React.RefObject<HTMLElement | null>,
  onMove?: (row: HTMLAnchorElement) => void,
) {
  const move = (step: 1 | -1) => {
    const links = [...(container.current?.querySelectorAll<HTMLAnchorElement>(ROWS) ?? [])];
    if (links.length === 0) return;
    const active = document.activeElement;
    const row = active?.closest("tr");
    const current = links.findIndex(
      (link) =>
        link === active || (row !== null && row !== undefined && link.closest("tr") === row),
    );
    const next =
      links[current === -1 ? 0 : Math.min(Math.max(current + step, 0), links.length - 1)];
    if (!next) return;
    next.focus();
    next.scrollIntoView?.({ block: "nearest" });
    onMove?.(next);
  };
  useShortcut({ keys: "j", description: "Next row", group: "Lists", run: () => move(1) });
  useShortcut({ keys: "k", description: "Previous row", group: "Lists", run: () => move(-1) });
}
