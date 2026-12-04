import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface SectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** What the section holds: "Authentication", "Why". */
  title: React.ReactNode;
  /** One line under the title: what the section is for. */
  description?: React.ReactNode;
  /** One fact at the right of the title: a total, a count. */
  aside?: React.ReactNode;
}

/** A titled part of a page: an h2, one line of what it is for, and its content under them. */
export function Section({ title, description, aside, className, children, ...rest }: SectionProps) {
  return (
    <section {...rest} className={cx("af-section", className)}>
      <div className="af-section-head">
        <div>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        {aside ? <div className="af-section-aside">{aside}</div> : null}
      </div>
      {children}
    </section>
  );
}
