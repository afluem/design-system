"use client";

import type * as React from "react";
import { useRef } from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";
import { useLink } from "../link/link.tsx";
import { useRowNavigation } from "../row-navigation/row-navigation.ts";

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
  /** J and K move through the rows; one list per page takes it, the list the page is about. */
  navigation?: boolean;
  /** Space on a row asks for its preview (a `Peek`); while one is open, J and K follow with it. */
  onPeek?: (id: string) => void;
  /** The row whose preview is open: marked, so the eye keeps its place. */
  peeked?: string;
}

function ListKeys({
  list,
  follow,
}: {
  list: React.RefObject<HTMLUListElement | null>;
  follow?: (row: HTMLAnchorElement) => void;
}) {
  useRowNavigation(list, follow);
  return null;
}

/** A list of records, each one link to its page: the title, one line under it and one fact at the end. */
export function LinkList({
  label,
  rows,
  footer,
  navigation = false,
  onPeek,
  peeked,
  className,
  onKeyDown,
  ...rest
}: LinkListProps) {
  const link = useLink();
  const list = useRef<HTMLUListElement>(null);
  const idOf = (row: Element | null) => row?.closest<HTMLElement>("[data-row]")?.dataset.row;
  return (
    <ul
      {...rest}
      ref={list}
      aria-label={label}
      className={cx("af-link-list", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!onPeek || event.key !== " " || event.defaultPrevented) return;
        const id = idOf(event.target as Element);
        if (!id || !(event.target as Element).matches(".af-link-row")) return;
        event.preventDefault();
        onPeek(id);
      }}
    >
      {navigation ? (
        <ListKeys
          list={list}
          follow={
            onPeek && peeked !== undefined
              ? (row) => {
                  const id = idOf(row);
                  if (id) onPeek(id);
                }
              : undefined
          }
        />
      ) : null}
      {rows.map((row) => (
        <li key={row.id} data-row={row.id}>
          {link({
            href: row.href,
            className: "af-link-row",
            "aria-current": peeked === row.id ? "true" : undefined,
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
