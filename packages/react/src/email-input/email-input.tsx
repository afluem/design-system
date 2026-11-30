"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import type * as React from "react";
import { useField } from "../field/field.tsx";
import { cx } from "../internal/cx.ts";

/** The mailbox domains most people's addresses end in, offered after "@". */
export const POPULAR_DOMAINS = [
  "gmail.com",
  "outlook.com",
  "yahoo.com",
  "icloud.com",
  "hotmail.com",
  "proton.me",
];

export interface EmailInputProps
  extends Omit<
    React.ComponentProps<"input">,
    "value" | "defaultValue" | "onChange" | "type" | "className"
  > {
  /** The address as typed. */
  value: string;
  /** Called with the address on each keystroke and when a suggestion is picked. */
  onValueChange: (value: string) => void;
  /** Domains offered before the popular ones, such as the workspace's own. */
  domains?: readonly string[];
  /** Opens the suggestions on mount, for a screenshot. */
  defaultOpen?: boolean;
  className?: string;
}

/** The suggestions for what is typed: once it holds "@", the part before it at each domain. */
export function emailSuggestions(value: string, domains: readonly string[] = []): string[] {
  const at = value.indexOf("@");
  if (at < 1) return [];
  const local = value.slice(0, at);
  const typed = value.slice(at + 1).toLowerCase();
  return [...new Set([...domains, ...POPULAR_DOMAINS].map((d) => d.toLowerCase()))]
    .filter((d) => d.startsWith(typed) && d !== typed)
    .map((d) => `${local}@${d}`);
}

/**
 * An email address field. After "@" it offers the domains passed in, then the popular mailbox
 * domains; the arrow keys move through them and Enter or a click fills the field.
 */
export function EmailInput({
  value,
  onValueChange,
  domains,
  defaultOpen,
  className,
  ...rest
}: EmailInputProps) {
  const field = useField();
  const items = emailSuggestions(value, domains);
  return (
    <Autocomplete.Root
      items={items}
      value={value}
      onValueChange={(next) => onValueChange(next)}
      filter={null}
      autoHighlight
      defaultOpen={defaultOpen}
    >
      <div
        className={cx("af-input", "af-input--mono", className)}
        data-invalid={field?.invalid ? "" : undefined}
      >
        <Autocomplete.Input
          id={field?.id}
          aria-labelledby={field?.labelId}
          aria-describedby={field?.describedBy}
          aria-invalid={field?.invalid || undefined}
          required={field?.required || undefined}
          type="email"
          autoComplete="off"
          spellCheck={false}
          {...rest}
        />
      </div>
      <Autocomplete.Portal>
        <Autocomplete.Positioner className="af-menu-positioner" align="start" sideOffset={4}>
          <Autocomplete.Popup className="af-menu af-autocomplete">
            <Autocomplete.List>
              {(item: string) => (
                <Autocomplete.Item key={item} value={item} className="af-menu-item af-mono">
                  {item}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}
