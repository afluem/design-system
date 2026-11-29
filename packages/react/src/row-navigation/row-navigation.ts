"use client";

import type * as React from "react";
import { useShortcut } from "../shortcuts/shortcuts.tsx";

/**
 * J and K move the keyboard focus through the row links (`.af-rowlink`) of a list,
 * from the row that holds the focus, wherever in the row it is. Enter opens the
 * focused row because the focus sits on its real link.
 */
export function useRowNavigation(container: React.RefObject<HTMLElement | null>) {
  const move = (step: 1 | -1) => {
    const links = [
      ...(container.current?.querySelectorAll<HTMLAnchorElement>("a.af-rowlink") ?? []),
    ];
    if (links.length === 0) return;
    const row = document.activeElement?.closest("tr");
    const current = links.findIndex((link) => link.closest("tr") === row);
    const next = current === -1 ? 0 : Math.min(Math.max(current + step, 0), links.length - 1);
    links[next]?.focus();
  };
  useShortcut({ keys: "j", description: "Next row", group: "Lists", run: () => move(1) });
  useShortcut({ keys: "k", description: "Previous row", group: "Lists", run: () => move(-1) });
}
