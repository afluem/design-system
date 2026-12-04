"use client";

import { Popover } from "@base-ui/react/popover";
import type * as React from "react";
import { useId, useRef, useState } from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface PickerOption {
  /** What the option stands for in the data: "delivered_rate", "gmail". */
  value: string;
  /** What a person reads: "Delivered rate", "Gmail". */
  label: string;
  /** The heading it is listed under, in the order groups first appear: "Rates". */
  group?: string;
  /** A short fact at the end of the row, in mono: a unit ("%"), a count ("38,005"). */
  hint?: React.ReactNode;
  /** Sets the label in mono, for a machine value such as a domain or a code. */
  mono?: boolean;
}

export interface OptionPickerProps {
  /** Names the picker, its list and its search: "Metrics", "Provider". */
  label: string;
  /** The button that opens it, given to the popover trigger as its `render`. */
  trigger: React.ReactElement;
  options: PickerOption[];
  /** The values chosen, in the order they were chosen. */
  value: string[];
  /** Called with the next values: a value added goes last. */
  onValueChange: (value: string[]) => void;
  /** How many must stay chosen; the last ones cannot be cleared. */
  min?: number;
  /** Shows the search; by default when there are more than seven options. */
  searchable?: boolean;
  /** Names the hint column over the list when the options have no groups: "Sent, last 7 days". */
  hintLabel?: string;
  /** Actions at the foot, after the count of chosen values: a Clear button. */
  footer?: React.ReactNode;
  /** Which edge of the trigger the picker lines up with. */
  align?: "start" | "end";
  /** Opens the picker on mount, for a screenshot. */
  defaultOpen?: boolean;
}

/**
 * A searchable list of options to choose several of, grouped under headings, each with a
 * check and a hint at its end; it stays open while choices are made. The arrow keys move
 * through the options from the search, and Enter or Space toggles the one highlighted.
 */
export function OptionPicker({
  label,
  trigger,
  options,
  value,
  onValueChange,
  min = 0,
  searchable = options.length > 7,
  hintLabel,
  footer,
  align = "start",
  defaultOpen = false,
}: OptionPickerProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const shown = options.filter(
    (o) => !term || o.label.toLowerCase().includes(term) || o.value.toLowerCase().includes(term),
  );
  const groups: { name: string | undefined; items: PickerOption[] }[] = [];
  for (const o of shown) {
    const g = groups.find((x) => x.name === o.group);
    if (g) g.items.push(o);
    else groups.push({ name: o.group, items: [o] });
  }
  const flat = groups.flatMap((g) => g.items);
  const at = Math.min(active, Math.max(flat.length - 1, 0));
  const optionId = (index: number) => `${id}-option-${index}`;
  const locked = (o: PickerOption) => value.includes(o.value) && value.length <= min;

  const toggle = (o: PickerOption | undefined) => {
    if (!o || locked(o)) return;
    onValueChange(
      value.includes(o.value) ? value.filter((v) => v !== o.value) : [...value, o.value],
    );
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = flat.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, at + 1),
      ArrowUp: Math.max(0, at - 1),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      const next = moves[event.key] ?? 0;
      setActive(next);
      list.current
        ?.querySelector(`#${CSS.escape(optionId(next))}`)
        ?.scrollIntoView?.({ block: "nearest" });
    } else if (event.key === "Enter" || (event.key === " " && !searchable)) {
      event.preventDefault();
      toggle(flat[at]);
    }
  };

  const navigation = {
    "aria-activedescendant": flat.length ? optionId(at) : undefined,
    onKeyDown,
  };
  let index = -1;

  return (
    <Popover.Root
      defaultOpen={defaultOpen}
      onOpenChange={(open) => {
        if (!open) setQuery("");
        setActive(0);
      }}
    >
      <Popover.Trigger render={trigger} />
      <Popover.Portal>
        <Popover.Positioner align={align} sideOffset={6} className="af-menu-positioner">
          <Popover.Popup
            className="af-popover af-picker"
            aria-label={label}
            initialFocus={searchable ? search : list}
          >
            {searchable ? (
              <label className="af-command-input">
                <Icon name="search" />
                <input
                  ref={search}
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={`${id}-list`}
                  aria-autocomplete="list"
                  aria-label={`Search ${label.toLowerCase()}`}
                  placeholder={`Search ${options.length} ${label.toLowerCase()}`}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                  }}
                  {...navigation}
                />
              </label>
            ) : null}
            <div
              ref={list}
              id={`${id}-list`}
              role="listbox"
              aria-label={label}
              aria-multiselectable="true"
              className="af-picker-list"
              tabIndex={searchable ? -1 : 0}
              {...(searchable ? {} : navigation)}
            >
              {flat.length === 0 ? (
                <p className="af-picker-empty">No {label.toLowerCase()} match.</p>
              ) : null}
              {groups.map((g) => {
                const chosen = g.items.filter((o) => value.includes(o.value)).length;
                const heading = g.name ?? hintLabel;
                return (
                  // biome-ignore lint/a11y/useSemanticElements: a group of options inside a listbox, which fieldset cannot be
                  <div
                    key={g.name ?? ""}
                    role="group"
                    aria-label={g.name ?? label}
                    className="af-picker-group"
                  >
                    {heading ? (
                      <small aria-hidden="true">
                        <span>{g.name}</span>
                        <span>
                          {g.name ? (chosen ? `${chosen} of ${g.items.length}` : "") : hintLabel}
                        </span>
                      </small>
                    ) : null}
                    {g.items.map((o) => {
                      index += 1;
                      const mine = index;
                      return (
                        // biome-ignore lint/a11y/useFocusableInteractive: focus stays on the search or the list, which points at the option
                        // biome-ignore lint/a11y/useKeyWithClickEvents: the keys are handled where the focus is
                        <div
                          key={o.value}
                          id={optionId(mine)}
                          role="option"
                          aria-selected={value.includes(o.value)}
                          aria-disabled={locked(o) || undefined}
                          data-highlighted={mine === at ? "" : undefined}
                          className="af-picker-option"
                          onPointerMove={() => setActive(mine)}
                          onClick={() => toggle(o)}
                        >
                          <span className="af-picker-box" aria-hidden="true" />
                          <span className={cx("af-picker-label", o.mono && "af-mono")}>
                            {o.label}
                          </span>
                          {o.hint !== undefined ? (
                            <span className="af-picker-hint">{o.hint}</span>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
            {value.length > 0 ? (
              <div className="af-picker-foot">
                <span>{value.length} selected</span>
                {footer}
              </div>
            ) : null}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
