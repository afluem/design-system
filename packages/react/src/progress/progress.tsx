import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface ProgressProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** Names the quantity: "Warm-up". */
  label: string;
  value: number;
  max: number;
}

/** A quantity with an end: day 9 of a 30-day warm-up. Not for work of unknown length. */
export function Progress({ label, value, max, className, ...rest }: ProgressProps) {
  const done = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
  return (
    <span
      {...rest}
      className={cx("af-progress", className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(Math.max(value, 0), max)}
    >
      <span style={{ width: `${done * 100}%` }} />
    </span>
  );
}
