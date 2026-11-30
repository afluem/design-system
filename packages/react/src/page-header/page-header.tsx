import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface PageHeaderProps extends Omit<React.ComponentProps<"header">, "title"> {
  /** The one title of the page: its h1. */
  title: React.ReactNode;
  /** The area the page belongs to, as an eyebrow: "Infrastructure", "Settings". Never a host: the eyebrow is uppercase. */
  crumbs?: React.ReactNode;
  /** How many records the page lists, beside the title. */
  count?: React.ReactNode;
  /** Sets the title in mono: a domain, a URL, an event name, an id. */
  mono?: boolean;
  /** One line under the title. */
  description?: React.ReactNode;
  /** Buttons at the right, the primary one last. */
  actions?: React.ReactNode;
}

/** Opens the content panel: where the page is, its title, and what can be done on it. */
export function PageHeader({
  title,
  crumbs,
  count,
  mono = false,
  description,
  actions,
  className,
  ...rest
}: PageHeaderProps) {
  return (
    <header {...rest} className={cx("af-page-header", className)}>
      <div>
        {crumbs ? <div className="af-eyebrow af-crumbs">{crumbs}</div> : null}
        <h1 className={mono ? "af-mono" : undefined}>
          {title}
          {count === undefined ? null : (
            <>
              {" "}
              <span className="af-mono af-muted">{count}</span>
            </>
          )}
        </h1>
        {description ? <p>{description}</p> : null}
      </div>
      {actions ? <div className="af-page-header-actions">{actions}</div> : null}
    </header>
  );
}
