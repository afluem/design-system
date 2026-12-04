"use client";

import type * as React from "react";
import { useEffect, useRef } from "react";
import { IconButton } from "../icon-button/icon-button.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface PeekProps extends Omit<React.ComponentProps<"aside">, "title"> {
  /** Whether the preview shows. Closed, it stays out of the tab order and of assistive technology. */
  open: boolean;
  /** What is previewed: the recipient, the address, the event. */
  title: React.ReactNode;
  /** One line under the title. */
  description?: React.ReactNode;
  /** Sets the title in mono: an address, an id, a URL. */
  mono?: boolean;
  /** The way out: the link to the record's own page, and the keys that work here. */
  footer?: React.ReactNode;
  /** Escape and the close button call it. */
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * A record's preview beside its list, without leaving the list: Space opens it on the focused row
 * of a `LinkList`, J and K move both, Escape closes it. Not a dialog: the list stays usable.
 */
export function Peek({
  open,
  title,
  description,
  mono = false,
  footer,
  onClose,
  children,
  className,
  ...rest
}: PeekProps) {
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) close.current();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <aside
      {...rest}
      className={cx("af-peek", className)}
      data-open={open || undefined}
      inert={!open}
      aria-hidden={!open || undefined}
    >
      <header className="af-peek-head">
        <div>
          <b className={mono ? "af-mono" : undefined}>{title}</b>
          {description ? <p>{description}</p> : null}
        </div>
        <IconButton label="Close the preview" onClick={onClose}>
          <Icon name="x" />
        </IconButton>
      </header>
      <div className="af-peek-body">{children}</div>
      {footer ? <footer className="af-peek-foot">{footer}</footer> : null}
    </aside>
  );
}
