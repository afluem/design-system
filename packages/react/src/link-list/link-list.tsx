"use client";

import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";
import { useLink } from "../link/link.tsx";

export interface LinkListRow {
  id: string;
  /** Where the row goes: the record's own page. */
  href: string;
  /** What the row is: a domain, an address, a report's name. */
  title: React.ReactNode;
  /** One muted line under the title. */
  detail?: React.ReactNode;
  /** One fact at the end, before the chevron: a `Status`, a count. */
  end?: React.ReactNode;
  /** Sets the title in mono: a domain, an IP, a URL. */
  mono?: boolean;
}

export interface LinkListProps extends Omit<React.ComponentProps<"ul">, "children"> {
  /** Names the list for assistive technology. */
  label: string;
  rows: LinkListRow[];
  /** A last row under the links: a `LoadMore`, or a count alone. */
  footer?: React.ReactNode;
}

/** A list of records, each one link to its page: the title, one line under it and one fact at the end. */
export function LinkList({ label, rows, footer, className, ...rest }: LinkListProps) {
  const link = useLink();
  return (
    <ul {...rest} aria-label={label} className={cx("af-link-list", className)}>
      {rows.map((row) => (
        <li key={row.id}>
          {link({
            href: row.href,
            className: "af-link-row",
            children: (
              <>
                <span className="af-link-row-text">
                  <span className={cx("af-link-row-title", row.mono && "af-mono")}>
                    {row.title}
                  </span>
                  {row.detail ? <span className="af-link-row-detail">{row.detail}</span> : null}
                </span>
                {row.end ? <span className="af-link-row-end">{row.end}</span> : <span />}
                <Icon name="chevronRight" size={18} />
              </>
            ),
          })}
        </li>
      ))}
      {footer ? <li className="af-link-list-foot">{footer}</li> : null}
    </ul>
  );
}
