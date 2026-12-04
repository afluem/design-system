"use client";

import type * as React from "react";
import { useEffect, useState } from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface CopyValueProps {
  /** What is shown; the value itself when `value` is left out. */
  children: React.ReactNode;
  /** What gets copied, when it differs from what is shown. */
  value?: string;
  /** Sets the value in mono: an id, a host, a DNS record. */
  mono?: boolean;
  /** Writes to the clipboard; defaults to `navigator.clipboard.writeText`. */
  writeText?: (value: string) => Promise<void>;
  className?: string;
}

/**
 * A value that copies itself on click: the copy glyph shows on hover and focus, then a check
 * for a second and a half. Use it for the ids, hosts and records a person pastes elsewhere.
 */
export function CopyValue({ children, value, mono = false, writeText, className }: CopyValueProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 1500);
    return () => clearTimeout(timer);
  }, [state]);
  const text = value ?? (typeof children === "string" ? children : "");
  return (
    <button
      type="button"
      className={cx("af-copy-value", mono && "af-mono", className)}
      data-state={state === "idle" ? undefined : state}
      title={state === "copied" ? "Copied" : "Copy"}
      onClick={async () => {
        try {
          await (writeText ?? ((t: string) => navigator.clipboard.writeText(t)))(text);
          setState("copied");
        } catch {
          setState("failed");
        }
      }}
    >
      <span translate="no">{children}</span>
      <Icon name={state === "copied" ? "check" : state === "failed" ? "x" : "copy"} size={13} />
      <span className="af-sr" role="status">
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : ""}
      </span>
    </button>
  );
}
