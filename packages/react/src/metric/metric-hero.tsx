import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface MetricHeroProps extends Omit<React.ComponentProps<"section">, "children"> {
  /** What the page counts: "Delivered", "In queue now". */
  label: React.ReactNode;
  /** The number, as it is read: "98.5", "124". */
  value: React.ReactNode;
  /** Its unit, set small after it: "%". */
  unit?: string;
  /** The change against the previous period: a `Delta`, and a word or two beside it. */
  change?: React.ReactNode;
  /** The count behind a rate: "13,549 of 13,756". */
  count?: React.ReactNode;
  /** Two to five facts that explain the number, name and value. */
  facts?: { label: React.ReactNode; value: React.ReactNode }[];
  /** The chart of the number over time, with its legend. */
  children: React.ReactNode;
}

/**
 * The top of a metric page: the number large, its change and the count behind it, a few
 * facts under it, and its chart beside it. Under 1000px the chart goes under the number.
 */
export function MetricHero({
  label,
  value,
  unit,
  change,
  count,
  facts = [],
  className,
  children,
  ...rest
}: MetricHeroProps) {
  return (
    <section {...rest} className={cx("af-card", "af-metric-hero", className)}>
      <div className="af-metric-hero-head">
        <span className="af-metric-hero-label">{label}</span>
        <span className="af-metric-hero-value">
          {value}
          {unit ? <small>{unit}</small> : null}
        </span>
        {change ? <span className="af-metric-hero-change">{change}</span> : null}
        {count ? <span className="af-metric-hero-count">{count}</span> : null}
        {facts.length > 0 ? (
          <dl className="af-metric-hero-facts">
            {facts.map((fact, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: facts are fixed for a page
              <div key={index}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
      <div className="af-metric-hero-chart">{children}</div>
    </section>
  );
}
