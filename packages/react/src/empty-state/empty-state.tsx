import type * as React from "react";

export interface EmptyStateProps {
  /** A 16px icon: the page's own for nothing yet, search for no match, cloud-off for an error. */
  icon: React.ReactNode;
  /** A sentence: "No journeys yet." or `No message matches "lena@exmaple.org".` */
  title: React.ReactNode;
  /** Only when the title alone is ambiguous; for an error, "Nothing was changed." and the reference. */
  description?: React.ReactNode;
  /** At most one action. */
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="af-empty">
      <span className="af-empty-icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      {action}
    </div>
  );
}
