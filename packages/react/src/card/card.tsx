import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface CardProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Names the card: an h2 under the page's h1. */
  title?: React.ReactNode;
  /** Sets the title in mono: a pool, a host, an id. */
  mono?: boolean;
  /** At the end of the head: a status, a count, a range in a `p`, one small action. */
  aside?: React.ReactNode;
  /** Pads the content. Leave it off for a table, a timeline or rows that run edge to edge. */
  padded?: boolean;
}

/** One object or one group of facts on the page, on a hairline. */
export function Card({
  title,
  mono = false,
  aside,
  padded = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <section {...rest} className={cx("af-card", className)}>
      {title || aside ? (
        <div className="af-card-head">
          {title ? <h2 className={mono ? "af-mono" : undefined}>{title}</h2> : null}
          {aside}
        </div>
      ) : null}
      {padded ? <div className="af-card-body">{children}</div> : children}
    </section>
  );
}
