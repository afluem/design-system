import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface RankedBar {
  /** Names the row: "Gmail", "mail.example.com". */
  label: string;
  /** How much of the track to fill, from 0 to 1, against the largest row or the scale. */
  value: number;
  /** Where the previous period stood on the same scale, from 0 to 1: a mark across the track. */
  previous?: number;
  /** The number written after the bar: "256,736", "98.4%". */
  display: React.ReactNode;
  /** A change against the previous period, after the number: a quiet `Delta`. */
  delta?: React.ReactNode;
  /** Sets the label in mono, for a machine value such as a domain. */
  mono?: boolean;
}

export interface RankedBarsProps extends Omit<React.ComponentProps<"ol">, "aria-label"> {
  /** Names the list: "Sent by provider". */
  label: string;
  /** The rows, the largest first. */
  rows: RankedBar[];
  /** Names the columns over the rows: `{ label: "Sending source", value: "Messages", delta: "Pass" }`. */
  head?: { label: string; value: string; delta?: string };
  /** The fill of the bars: `neutral` ink for a volume, `warn` or `fail` only for a value that needs attention. */
  tone?: "neutral" | "warn" | "fail";
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * One value split by a dimension, the largest first: each row its label, a bar in neutral
 * ink with the previous period marked across it, the number and its change.
 */
export function RankedBars({
  label,
  rows,
  head,
  tone = "neutral",
  className,
  ...rest
}: RankedBarsProps) {
  return (
    <ol {...rest} aria-label={label} className={cx("af-ranked", className)}>
      {head ? (
        <li className="af-ranked-row af-ranked-head" aria-hidden="true">
          <span>{head.label}</span>
          <span />
          <span className="af-row-share-value">{head.value}</span>
          <span className="af-ranked-delta">{head.delta}</span>
        </li>
      ) : null}
      {rows.map((row) => (
        <li key={row.label} className="af-ranked-row">
          <span className={cx("af-ranked-label", row.mono && "af-mono")}>{row.label}</span>
          <span className="af-row-share-track" aria-hidden="true">
            <span
              className="af-row-share-fill"
              data-tone={tone === "neutral" ? undefined : tone}
              style={{ width: `${(clamp(row.value) * 100).toFixed(1)}%` }}
            />
            {row.previous === undefined ? null : (
              <span
                className="af-row-share-mark af-ranked-previous"
                style={{ left: `${(clamp(row.previous) * 100).toFixed(1)}%` }}
              />
            )}
          </span>
          <span className="af-row-share-value">{row.display}</span>
          <span className="af-ranked-delta">{row.delta}</span>
        </li>
      ))}
    </ol>
  );
}
