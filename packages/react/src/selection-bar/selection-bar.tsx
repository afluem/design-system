import type * as React from "react";

export interface SelectionBarProps {
  count: number;
  /** One fact about the selection: "No failed checks". */
  fact?: React.ReactNode;
  /** Clear and the bulk actions, primary last. */
  children: React.ReactNode;
}

/** Always present under a list with bulk actions, so selecting a row never moves the page. */
export function SelectionBar({ count, fact, children }: SelectionBarProps) {
  return (
    <section className="af-selection-bar" aria-label="Selection">
      <b aria-live="polite">{count === 0 ? "None selected" : `${count} selected`}</b>
      {fact ? <span className="af-muted">{fact}</span> : null}
      <span className="af-selection-actions">{children}</span>
    </section>
  );
}
