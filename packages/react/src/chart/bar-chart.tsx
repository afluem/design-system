import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { type ChartTone, TONE } from "./sparkline.tsx";

export interface BarSeries {
  id: string;
  /** The word in the legend: "Delivered". */
  label: string;
  tone: ChartTone;
  /** How the legend draws it: a square for bars, a line for a series, a dash for a ghost or a threshold. */
  mark?: "bar" | "line" | "dash";
}

export interface BarChartProps {
  /** Says what the chart shows, for people who cannot see it. */
  label: string;
  /** Stacked from the baseline up, in this order. */
  series: BarSeries[];
  /** One bucket per bar; `values` follows the order of `series`. */
  data: { label: string; values: number[] }[];
  /** Label every nth bar on the axis. */
  every?: number;
  className?: string;
}

const W = 720;
const LEFT = 34;
const BASE = 160;
const TOP = 6;

function niceStep(max: number): number {
  const raw = max / 3 || 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const unit = [1, 2, 4, 5, 10].find((n) => n * power >= raw) ?? 10;
  return unit * power;
}

/** The colors of a chart, named. A chart's legend is text, never color alone. */
export function Legend({
  series,
  className,
  ...rest
}: { series: BarSeries[] } & Omit<React.ComponentProps<"div">, "children">) {
  return (
    <div {...rest} className={cx("af-legend", className)}>
      {series.map((item) => (
        <span key={item.id}>
          <i data-tone={item.tone} data-mark={item.mark ?? "bar"} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

/** Counts per bucket, stacked by status, on three gridlines and a zero line. */
export function BarChart({ label, series, data, every = 4, className }: BarChartProps) {
  const totals = data.map((bucket) => bucket.values.reduce((sum, value) => sum + value, 0));
  const step = niceStep(Math.max(...totals, 1));
  const max = step * 3;
  const scale = (BASE - TOP) / max;
  const slot = (W - LEFT) / Math.max(data.length, 1);
  const width = slot * 0.64;
  return (
    <div className={cx("af-chart", className)}>
      <svg viewBox={`0 0 ${W} 180`} role="img" aria-label={label}>
        {[0, 1, 2, 3].map((n) => {
          const y = BASE - n * step * scale;
          return (
            <g key={n}>
              <line
                x1={LEFT}
                x2={W}
                y1={y}
                y2={y}
                stroke="var(--af-color-line)"
                strokeDasharray={n === 0 ? undefined : "2 4"}
              />
              <text x={LEFT - 8} y={y + 4} textAnchor="end">
                {n * step}
              </text>
            </g>
          );
        })}
        {data.map((bucket, index) => {
          const x = LEFT + index * slot + (slot - width) / 2;
          let top = BASE;
          return (
            <g key={bucket.label}>
              {series.map((item, at) => {
                const height = Math.max((bucket.values[at] ?? 0) * scale, 0.5);
                top -= height;
                return (
                  <rect
                    key={item.id}
                    x={x}
                    y={top}
                    width={width}
                    height={height}
                    fill={TONE[item.tone]}
                  />
                );
              })}
              {index % every === 0 ? (
                <text x={x + width / 2} y={176} textAnchor="middle">
                  {bucket.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
