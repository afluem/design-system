"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type * as React from "react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon } from "../internal/icon.tsx";
import { Kbd } from "../kbd/kbd.tsx";
import { useShortcut } from "../shortcuts/shortcuts.tsx";

export interface CommandItem {
  id: string;
  label: string;
  /** Group heading; results from the other view name it ("Messages, Infrastructure"). */
  group: string;
  /** Extra words that match the item. */
  keywords?: string[];
  icon?: React.ReactNode;
  /** Keys shown at the right, in the form of `useShortcut` ("g o", "c"). */
  keys?: string;
  /** Shown at the right when there are no keys, such as a status. */
  meta?: React.ReactNode;
  onSelect: () => void;
}

export interface CommandMenuProps {
  items: CommandItem[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Called with every change of the search text, to load results from the server. */
  onQueryChange?: (query: string) => void;
  /** Set to false when `items` are already the results for the query. */
  filter?: boolean;
  placeholder?: string;
}

export function filterCommands(items: CommandItem[], query: string): CommandItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return items;
  return items.filter((item) => {
    const text = [item.label, item.group, ...(item.keywords ?? [])].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

/** Cmd K (Ctrl K off Apple platforms) opens it from every page, also from a text field. */
export function CommandMenu({
  items,
  open: openProp,
  onOpenChange,
  onQueryChange,
  filter = true,
  placeholder = "Search or jump to",
}: CommandMenuProps) {
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };
  const [query, setQueryState] = useState("");
  const [activeState, setActive] = useState(0);
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);

  useShortcut({
    keys: "mod+k",
    description: "Command menu",
    group: "General",
    run: () => setOpen(!open),
  });

  const setQuery = (next: string) => {
    setQueryState(next);
    setActive(0);
    onQueryChange?.(next);
  };

  const results = useMemo(
    () => (filter ? filterCommands(items, query) : items),
    [filter, items, query],
  );
  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of results) map.set(item.group, [...(map.get(item.group) ?? []), item]);
    return [...map.entries()];
  }, [results]);
  const ordered = groups.flatMap(([, groupItems]) => groupItems);
  const active = Math.min(activeState, Math.max(ordered.length - 1, 0));
  const optionId = (index: number) => `${listId}-${index}`;

  useEffect(() => {
    if (!open) {
      setQueryState("");
      setActive(0);
    }
  }, [open]);

  const activeId = ordered.length > 0 ? optionId(active) : undefined;
  useEffect(() => {
    if (open && activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: "nearest" });
  }, [open, activeId]);

  const choose = (item: CommandItem | undefined) => {
    if (!item) return;
    setOpen(false);
    item.onSelect();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    const last = ordered.length - 1;
    if (event.key === "ArrowDown") setActive(Math.min(active + 1, last));
    else if (event.key === "ArrowUp") setActive(Math.max(active - 1, 0));
    else if (event.key === "Home") setActive(0);
    else if (event.key === "End") setActive(last);
    else if (event.key === "Enter") choose(ordered[active]);
    else return;
    event.preventDefault();
  };

  let index = -1;

  return (
    <BaseDialog.Root open={open} onOpenChange={setOpen}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="af-backdrop" />
        <BaseDialog.Popup
          className="af-command af-layer"
          data-af-command=""
          aria-label="Command menu"
          initialFocus={input}
        >
          <div className="af-command-input">
            <Icon name="search" />
            <input
              ref={input}
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={activeId}
              aria-label="Search commands"
              placeholder={placeholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onKeyDown}
            />
            <kbd className="af-kbd">Esc</kbd>
          </div>
          <div className="af-command-list">
            <p className="af-command-empty" role="status">
              {ordered.length === 0 ? "No results" : ""}
            </p>
            <div id={listId} role="listbox" aria-label="Results">
              {groups.map(([group, groupItems]) => (
                // biome-ignore lint/a11y/useSemanticElements: a group inside a listbox; a fieldset is not valid there
                <div key={group} role="group" aria-label={group} className="af-command-group">
                  <small aria-hidden="true">{group}</small>
                  {groupItems.map((item) => {
                    index += 1;
                    const current = index;
                    return (
                      // biome-ignore lint/a11y/useKeyWithClickEvents: the combobox input handles the keys through aria-activedescendant
                      <div
                        key={item.id}
                        id={optionId(current)}
                        role="option"
                        aria-selected={current === active}
                        tabIndex={-1}
                        className="af-command-item"
                        onPointerMove={() => setActive(current)}
                        onClick={() => choose(item)}
                      >
                        {item.icon}
                        {item.label}
                        <span>{item.keys ? <Kbd shortcut={item.keys} /> : item.meta}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
