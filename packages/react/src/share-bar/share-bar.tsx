import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface ShareBarProps {
  /** How much of the track to fill, from 0 to 1. */
  value: number;
  /** The number written beside the bar, which is what it says: "39.3%", "2.6%". */
  children: React.ReactNode;
  /** A mark across the track, from 0 to 1: a limit, such as 2% on a 3% scale. */
  threshold?: number;
  /** The fill: neutral for a share, warn or fail for a value past its threshold. */
  tone?: "neutral" | "warn" | "fail";
  className?: string;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** A share inside a table row: a track, its fill, an optional threshold mark, and the number. */
export function ShareBar({
  value,
  children,
  threshold,
  tone = "neutral",
  className,
}: ShareBarProps) {
  return (
    <span className={cx("af-row-share", className)}>
      <span className="af-row-share-track" aria-hidden="true">
        <span
          className="af-row-share-fill"
          data-tone={tone}
          style={{ width: `${(clamp(value) * 100).toFixed(1)}%` }}
        />
        {threshold === undefined ? null : (
          <span
            className="af-row-share-mark"
            style={{ left: `${(clamp(threshold) * 100).toFixed(1)}%` }}
          />
        )}
      </span>
      <span className="af-row-share-value">{children}</span>
    </span>
  );
}
