"use client";

import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { useLink } from "../link/link.tsx";

export interface MetricProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** What is counted: "Queued", "Delivered, 7 days". */
  label: React.ReactNode;
  icon?: React.ReactNode;
  /** The number, as it is read: "214", "98.4", "14:32". */
  value: React.ReactNode;
  /** Its unit, set small after it: "%", "m", "d". */
  unit?: string;
  /** One fact that explains the number, or its change: "+6.2%". */
  detail?: React.ReactNode;
  /** Colors the detail when it is a change that is good or bad. Leave it off for a plain fact. */
  tone?: "ok" | "fail";
  /** A `Sparkline`, at the end of the detail line. */
  spark?: React.ReactNode;
  /** Makes the whole metric a link to the list behind the number. */
  href?: string;
  /** Marks the metric whose page is open, inside `MetricTabs`. */
  current?: boolean;
  /** Makes the whole metric a button that picks what the page below shows, inside `Metrics`. */
  onSelect?: () => void;
  /** Marks the metric the page below shows, when it is a button. */
  selected?: boolean;
}

/** One number the page is about, with what it counts and one fact beside it. */
export function Metric({
  label,
  icon,
  value,
  unit,
  detail,
  tone,
  spark,
  href,
  current = false,
  onSelect,
  selected = false,
  className,
  ...rest
}: MetricProps) {
  const link = useLink();
  const content = (
    <>
      <span className="af-metric-label">
        {icon}
        {label}
      </span>
      <span className="af-metric-value">
        {value}
        {unit ? <small>{unit}</small> : null}
      </span>
      {detail || spark ? (
        <span className="af-metric-delta">
          <span className={tone ? `af-${tone}` : undefined}>{detail}</span>
          {spark}
        </span>
      ) : null}
    </>
  );
  const classes = cx("af-metric", (current || selected) && "af-metric--current", className);
  if (onSelect) {
    return (
      <button type="button" className={classes} aria-pressed={selected} onClick={onSelect}>
        {content}
      </button>
    );
  }
  if (href) {
    return link({
      href,
      className: classes,
      children: content,
      ...(current ? { "aria-current": "page" as const } : {}),
    });
  }
  return (
    <div {...rest} className={classes}>
      {content}
    </div>
  );
}

export interface MetricsProps extends React.ComponentProps<"div"> {
  /** How many metrics share a row, from one to six; four by default. */
  columns?: number;
}

/** A row of metrics that share one hairline box. */
export function Metrics({ columns, className, style, ...rest }: MetricsProps) {
  return (
    <div
      {...rest}
      className={cx("af-metrics", className)}
      style={
        columns
          ? ({
              ...style,
              "--af-metrics-columns": Math.min(6, Math.max(1, columns)),
            } as React.CSSProperties)
          : style
      }
    />
  );
}

export interface MetricTabsProps extends Omit<React.ComponentProps<"nav">, "aria-label"> {
  /** Names the navigation: "Metric". */
  label: string;
}

/**
 * The metrics of the Overview as the switch between their pages: each `Metric` takes an
 * `href`, and the open one takes `current`.
 */
export function MetricTabs({ label, className, ...rest }: MetricTabsProps) {
  return <nav {...rest} aria-label={label} className={cx("af-metrics", className)} />;
}
