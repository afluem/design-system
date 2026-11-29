import type * as React from "react";
import { Button } from "../button/button";

export interface PagerProps {
  /** The current page, from 1. */
  page: number;
  pageCount: number;
  /** A real link per page, so filters and the page live in the URL. */
  getHref?: (page: number) => string;
  /** Used when there is no href. */
  onPageChange?: (page: number) => void;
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

export function Pager({ page, pageCount, getHref, onPageChange }: PagerProps) {
  const go = (target: number) =>
    getHref
      ? { render: (props: React.ComponentProps<"a">) => <a {...props} href={getHref(target)} /> }
      : { onClick: () => onPageChange?.(target) };
  const list = pageList(page, pageCount);
  return (
    <nav className="af-pager" aria-label="Pagination">
      <Button size="sm" disabled={page <= 1} {...(page > 1 ? go(page - 1) : {})}>
        Previous
      </Button>
      {list.map((p, index) =>
        p === "gap" ? (
          <span key={`gap-before-${list[index + 1]}`} aria-hidden="true">
            ...
          </span>
        ) : getHref ? (
          <a
            key={p}
            href={getHref(p)}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
          >
            {p}
          </a>
        ) : (
          <a
            key={p}
            href={`#page-${p}`}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
            onClick={(event) => {
              event.preventDefault();
              onPageChange?.(p);
            }}
          >
            {p}
          </a>
        ),
      )}
      <Button size="sm" disabled={page >= pageCount} {...(page < pageCount ? go(page + 1) : {})}>
        Next
      </Button>
    </nav>
  );
}
