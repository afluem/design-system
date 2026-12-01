"use client";

import type * as React from "react";
import { useRef, useState } from "react";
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
  /**
   * One bucket per bar; `values` follows the order of `series`. `label` is the axis ("14:00"),
   * `title` the head of its tooltip ("Nov 30, 14:00"), the label when absent.
   */
  data: { label: string; title?: string; values: number[] }[];
  /** Writes a count in the tooltip; thousands separated by default. */
  format?: (value: number) => string;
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

/**
 * Counts per bucket, stacked by status, on three gridlines and a zero line. A pointer or the
 * arrow keys pick a bucket, and its tooltip, announced as it changes, gives each count and the total.
 */
export function BarChart({
  label,
  series,
  data,
  every = 4,
  format = (value) => value.toLocaleString("en-US"),
  className,
}: BarChartProps) {
  const svg = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const totals = data.map((bucket) => bucket.values.reduce((sum, value) => sum + value, 0));
  const step = niceStep(Math.max(...totals, 1));
  const max = step * 3;
  const scale = (BASE - TOP) / max;
  const n = Math.max(data.length, 1);
  const slot = (W - LEFT) / n;
  const width = slot * 0.64;

  const indexAt = (clientX: number) => {
    const box = svg.current?.getBoundingClientRect();
    if (!box || box.width === 0) return 0;
    const at = ((clientX - box.left) / box.width) * W;
    return Math.min(n - 1, Math.max(0, Math.floor((at - LEFT) / slot)));
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = n - 1;
    const moves: Record<string, number> = {
      ArrowLeft: Math.max(0, (active ?? last + 1) - 1),
      ArrowRight: Math.min(last, (active ?? -1) + 1),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key] ?? null);
    } else if (event.key === "Escape" && active !== null) {
      event.preventDefault();
      setActive(null);
    }
  };

  const bucket = active === null ? undefined : data[active];
  return (
    <div className={cx("af-chart", className)}>
      <figure
        className="af-timeseries-plot"
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the arrow keys pick a bucket, and its tooltip is announced
        tabIndex={0}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
      >
        <svg
          ref={svg}
          viewBox={`0 0 ${W} 180`}
          aria-hidden="true"
          onPointerMove={(event) => setActive(indexAt(event.clientX))}
          onPointerLeave={() => setActive(null)}
        >
          {active !== null ? (
            <rect
              className="af-bar-highlight"
              x={LEFT + active * slot}
              y={TOP}
              width={slot}
              height={BASE - TOP}
            />
          ) : null}
          {[0, 1, 2, 3].map((k) => {
            const y = BASE - k * step * scale;
            return (
              <g key={k}>
                <line
                  x1={LEFT}
                  x2={W}
                  y1={y}
                  y2={y}
                  stroke="var(--af-color-line)"
                  strokeDasharray={k === 0 ? undefined : "2 4"}
                />
                <text x={LEFT - 8} y={y + 4} textAnchor="end">
                  {k * step}
                </text>
              </g>
            );
          })}
          {data.map((item, index) => {
            const x = LEFT + index * slot + (slot - width) / 2;
            let top = BASE;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: bucket labels may repeat across days
              <g key={index} data-dim={active !== null && active !== index ? "" : undefined}>
                {series.map((s, at) => {
                  const height = Math.max((item.values[at] ?? 0) * scale, 0.5);
                  top -= height;
                  return (
                    <rect
                      key={s.id}
                      x={x}
                      y={top}
                      width={width}
                      height={height}
                      fill={TONE[s.tone]}
                    />
                  );
                })}
                {index % every === 0 ? (
                  <text x={x + width / 2} y={176} textAnchor="middle">
                    {item.label}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        <div
          className={cx(
            "af-chart-tooltip",
            active !== null && active > n * 0.6 && "af-chart-tooltip--end",
          )}
          role="status"
          hidden={active === null}
          style={
            active === null
              ? undefined
              : { left: `${(((LEFT + (active + 0.5) * slot) / W) * 100).toFixed(2)}%` }
          }
        >
          {bucket && active !== null ? (
            <>
              <span className="af-chart-tooltip-head">{bucket.title ?? bucket.label}</span>
              {series.map((s, at) => (
                <span key={s.id} className="af-chart-tooltip-row">
                  <span>
                    <i data-tone={s.tone} data-mark="bar" />
                    {s.label}
                  </span>
                  <b>{format(bucket.values[at] ?? 0)}</b>
                </span>
              ))}
              <span className="af-chart-tooltip-row af-chart-tooltip-foot">
                <span>Total</span>
                <b>{format(totals[active] ?? 0)}</b>
              </span>
            </>
          ) : null}
        </div>
      </figure>
    </div>
  );
}
