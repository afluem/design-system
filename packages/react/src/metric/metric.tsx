import type * as React from "react";
import { cx } from "../internal/cx.ts";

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
  className,
  ...rest
}: MetricProps) {
  return (
    <div {...rest} className={cx("af-metric", className)}>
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
    </div>
  );
}

/** A row of two to four metrics that share one hairline box. */
export function Metrics({ className, ...rest }: React.ComponentProps<"div">) {
  return <div {...rest} className={cx("af-metrics", className)} />;
}
