"use client";

import { Fragment } from "react";
import { Button } from "../button/button.tsx";
import { useLink } from "../link/link.tsx";

export interface PagerProps {
  /** The current page, from 1. A page past the last one is shown as the last. */
  page: number;
  pageCount: number;
  /** A real link per page, so filters and the page live in the URL. */
  getHref?: (page: number) => string;
  /** Used when there is no href. */
  onPageChange?: (page: number) => void;
  /** Shows the J, K and Enter hint before the pages, for the list that `useRowNavigation` drives. */
  keysHint?: boolean;
}

/** 1, 2, 3, ..., the last page; always the first, the last and the neighbours of the current one. */
export function pageList(page: number, pageCount: number): (number | "gap")[] {
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  if (page <= 3) for (const p of [2, 3]) pages.add(p);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  for (const [index, p] of sorted.entries()) {
    const previous = sorted[index - 1];
    if (previous !== undefined && p - previous > 1) out.push("gap");
    out.push(p);
  }
  return out;
}

export function Pager({ page, pageCount, getHref, onPageChange, keysHint = false }: PagerProps) {
  const link = useLink();
  const last = Math.max(1, pageCount);
  const current = Math.min(Math.max(1, page), last);
  const list = pageList(current, last);
  const step = (target: number, label: string, enabled: boolean) =>
    getHref && enabled ? (
      <Button size="sm" render={(props) => link({ ...props, href: getHref(target) })}>
        {label}
      </Button>
    ) : (
      <Button size="sm" disabled={!enabled} onClick={() => onPageChange?.(target)}>
        {label}
      </Button>
    );
  return (
    <nav className="af-pager" aria-label="Pagination">
      {keysHint ? (
        <span className="af-pager-keys" aria-hidden="true">
          <span className="af-kbd">J</span>
          <span className="af-kbd">K</span>
          <span>move</span>
          <span className="af-kbd">Enter</span>
          <span>open</span>
        </span>
      ) : null}
      {step(current - 1, "Previous", current > 1)}
      {list.map((p, index) => {
        if (p === "gap") {
          return (
            <span key={`gap-before-${list[index + 1]}`} aria-hidden="true">
              ...
            </span>
          );
        }
        const shared = {
          "aria-current": p === current ? ("page" as const) : undefined,
          "aria-label": `Page ${p}`,
        };
        return getHref ? (
          <Fragment key={p}>{link({ href: getHref(p), children: p, ...shared })}</Fragment>
        ) : (
          <button key={p} type="button" {...shared} onClick={() => onPageChange?.(p)}>
            {p}
          </button>
        );
      })}
      {step(current + 1, "Next", current < last)}
    </nav>
  );
}
