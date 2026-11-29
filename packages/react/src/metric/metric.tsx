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
  /** One fact that explains the number. */
  detail?: React.ReactNode;
}

/** One number the page is about, with what it counts and one fact beside it. */
export function Metric({ label, icon, value, unit, detail, className, ...rest }: MetricProps) {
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
      {detail ? (
        <span className="af-metric-delta">
          <span>{detail}</span>
        </span>
      ) : null}
    </div>
  );
}

/** A row of two to four metrics that share one hairline box. */
export function Metrics({ className, ...rest }: React.ComponentProps<"div">) {
  return <div {...rest} className={cx("af-metrics", className)} />;
}
