import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface AgeMatrixRow {
  id: string;
  /** What the row is: a mailbox provider, a pool. */
  label: React.ReactNode;
  /** One count per column, in column order. */
  values: number[];
}

export interface AgeMatrixProps {
  /** Names the table for assistive technology: "Messages in queue by provider and age". */
  label: string;
  /** The heading of the first column: "Provider". */
  rowHeader: string;
  /** The age buckets, youngest first: "5m", "10m", ... "640m+". */
  columns: string[];
  rows: AgeMatrixRow[];
  /** Adds a Total column at the end of each row. */
  total?: boolean;
  className?: string;
}

const count = (n: number) => n.toLocaleString("en-US");

/**
 * Counts by row and age, as in Postfix qshape: each cell is shaded in one hue by its
 * share of the largest cell, and the count is always written, so the shade is never
 * the only way to read it.
 */
export function AgeMatrix({
  label,
  rowHeader,
  columns,
  rows,
  total = false,
  className,
}: AgeMatrixProps) {
  const max = Math.max(1, ...rows.flatMap((row) => row.values));
  return (
    <div
      className={cx("af-table-scroll", className)}
      {...{ tabIndex: 0, role: "region", "aria-label": label }}
    >
      <table className="af-table af-table--fixed af-age-matrix" aria-label={label}>
        <colgroup>
          <col className="af-age-matrix-head" />
          {columns.map((column) => (
            <col key={column} />
          ))}
          {total ? <col className="af-age-matrix-total" /> : null}
        </colgroup>
        <thead>
          <tr>
            <th>{rowHeader}</th>
            {columns.map((column) => (
              <th key={column} className="af-num">
                {column}
              </th>
            ))}
            {total ? <th className="af-num">Total</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row">{row.label}</th>
              {columns.map((column, index) => {
                const value = row.values[index] ?? 0;
                const heat = value / max;
                return (
                  <td
                    key={column}
                    className="af-num"
                    data-heat={value === 0 ? "none" : heat > 0.6 ? "strong" : "some"}
                    style={{ "--af-heat": heat.toFixed(2) } as React.CSSProperties}
                  >
                    {value === 0 ? "-" : count(value)}
                  </td>
                );
              })}
              {total ? (
                <td className="af-num">
                  {count(row.values.reduce((sum, value) => sum + value, 0))}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
