"use client";

import type * as React from "react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.ts";
import { niceStep } from "../internal/nice-step.ts";
import { type ChartTone, TONE } from "./sparkline.tsx";

export interface TimeSeries {
  id: string;
  /** The word in the legend and the tooltip: "Delivered", "Previous 24h". */
  label: string;
  tone: ChartTone;
  /** One value per bucket, oldest first; null where the bucket has nothing to show. */
  values: (number | null)[];
  /**
   * "line" is what the page is about, with a soft area under it; "ghost" is the comparison,
   * dashed; "context" is one of several values beside the line, thin and faint, under it.
   */
  variant?: "line" | "ghost" | "context";
}

export interface ChartReference {
  /** Where the line sits, in the units of the series. */
  value: number;
  /** The value written at the end of the line: "2%". */
  label: string;
  tone: "warn" | "fail";
}

export interface TimeSeriesChartProps {
  /** Says what the chart shows and its headline, for people who cannot see it. */
  label: string;
  /** One label per bucket, oldest first, as the axis and the tooltip print it: "14:00". */
  buckets: string[];
  /** The lines: the one the page is about first, then a ghost of the previous period. */
  series: TimeSeries[];
  /** The y range; by default from 0 to a round number above every value. */
  domain?: [number, number];
  /** Writes a value for the axis and the tooltip: (v) => `${v.toFixed(1)}%`. */
  format?: (value: number) => string;
  /** Thresholds drawn across the chart with their value. */
  references?: ChartReference[];
  /** The first bucket that is still filling; it and the ones after it are hatched. */
  partialFrom?: number;
  /** Buckets whose value rests on too few messages to trust; their points are drawn hollow. */
  weak?: number[];
  /** The counts behind the lines, as bars on the same axis under the chart: messages sent. */
  strip?: { label: string; values: number[] };
  /** Label every nth bucket on the axis, or a multiple of it when labels would sit closer than 56px. */
  every?: number;
  /** More rows for the tooltip of a bucket, under the series. */
  detail?: (index: number) => React.ReactNode;
  /** Drag across buckets to call this with the first and last bucket of the selection. */
  onRangeSelect?: (from: number, to: number) => void;
  /** Writes each line's label at its last value, for several values split by a dimension. */
  endLabels?: boolean;
  className?: string;
}

const WIDTH = 720;
const LEFT = 44;
const END_LABELS = 128;
const TOP = 8;
const BASE = 168;
const STRIP_TOP = 182;
const STRIP_BASE = 210;

const plain = (value: number) => {
  const text = value.toFixed(value !== 0 && Math.abs(value) < 10 ? 1 : 0);
  return text.endsWith(".0") ? text.slice(0, -2) : text;
};

/**
 * Values over time as lines on four round gridlines: the series the page is about, the
 * previous period as a dashed ghost, thresholds, the bucket still filling hatched, and the
 * counts behind it as bars underneath. A pointer or the arrow keys move one crosshair, whose
 * tooltip is announced as it changes; dragging across buckets selects a range.
 */
export function TimeSeriesChart({
  label,
  buckets,
  series,
  domain,
  format = plain,
  references = [],
  partialFrom,
  weak = [],
  strip,
  every = 4,
  detail,
  onRangeSelect,
  endLabels = false,
  className,
}: TimeSeriesChartProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const plot = useRef<HTMLElement>(null);
  const [W, setWidth] = useState(WIDTH);
  useLayoutEffect(() => {
    const el = plot.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const width = Math.round(el.clientWidth);
      if (width > 0) setWidth(width);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const RIGHT = endLabels ? END_LABELS : 8;
  const [active, setActive] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);

  const n = Math.max(buckets.length, 1);
  const slot = (W - LEFT - RIGHT) / n;
  const x = (index: number) => LEFT + slot * (index + 0.5);
  const all = [
    ...series.flatMap((s) => s.values.filter((v): v is number => v !== null)),
    ...references.map((r) => r.value),
  ];
  const step = niceStep(Math.max(...all, 0), [1, 2, 2.5, 4, 5, 10]);
  const [min, max] = domain ?? [0, step * 3];
  const y = (value: number) => BASE - ((value - min) / (max - min || 1)) * (BASE - TOP);
  const ticks = [0, 1, 2, 3].map((k) => min + ((max - min) * k) / 3);
  const height = strip ? 232 : 192;
  const axisY = strip ? 226 : 186;
  const stripMax = strip ? Math.max(1, ...strip.values) : 1;

  const segments = (values: (number | null)[]) => {
    const runs: [number, number][][] = [];
    let run: [number, number][] = [];
    values.forEach((value, index) => {
      if (value === null) {
        if (run.length) runs.push(run);
        run = [];
      } else run.push([x(index), y(value)]);
    });
    if (run.length) runs.push(run);
    return runs;
  };
  const path = (run: [number, number][]) =>
    run.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join(" ");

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

  const main = series.find((s) => (s.variant ?? "line") === "line");
  const split = series.some((s) => s.variant === "context");
  const spaced = every * Math.max(1, Math.ceil(56 / (slot * every)));
  const drawn = [...series].sort(
    (a, b) => Number(a.variant !== "context") - Number(b.variant !== "context"),
  );
  const ends = endLabels
    ? series
        .filter((s) => s.variant !== "ghost")
        .flatMap((s) => {
          const value = s.values.filter((v) => v !== null).at(-1);
          return value === null || value === undefined ? [] : [{ s, at: y(value) }];
        })
        .sort((a, b) => a.at - b.at)
    : [];
  for (let k = 1; k < ends.length; k++) {
    const prev = ends[k - 1]?.at ?? 0;
    const end = ends[k];
    if (end && end.at - prev < 16) end.at = prev + 16;
  }
  const over = (ends[ends.length - 1]?.at ?? 0) - BASE;
  if (over > 0) for (const e of ends) e.at -= over;
  const selection = drag && drag.from !== drag.to ? drag : null;

  return (
    <div className={cx("af-chart", "af-timeseries", className)}>
      <figure
        ref={plot}
        className="af-timeseries-plot"
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the arrow keys move the crosshair, and the tooltip is announced
        tabIndex={0}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
      >
        <svg
          ref={svg}
          viewBox={`0 0 ${W} ${height}`}
          aria-hidden="true"
          onPointerMove={(event) => {
            const index = indexAt(event.clientX);
            setActive(index);
            if (drag) setDrag({ from: drag.from, to: index });
          }}
          onPointerLeave={() => {
            setActive(null);
            setDrag(null);
          }}
          onPointerDown={(event) => {
            if (!onRangeSelect) return;
            const index = indexAt(event.clientX);
            setDrag({ from: index, to: index });
          }}
          onPointerUp={(event) => {
            if (!drag || !onRangeSelect) return;
            const index = indexAt(event.clientX);
            setDrag(null);
            if (index !== drag.from)
              onRangeSelect(Math.min(drag.from, index), Math.max(drag.from, index));
          }}
        >
          <defs>
            <pattern
              id={`${id}-partial`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke="var(--af-color-line-strong)"
                strokeWidth="2"
              />
            </pattern>
          </defs>
          {partialFrom !== undefined && partialFrom < n ? (
            <rect
              className="af-timeseries-partial"
              x={LEFT + slot * partialFrom}
              y={TOP}
              width={slot * (n - partialFrom)}
              height={BASE - TOP}
              fill={`url(#${id}-partial)`}
            />
          ) : null}
          {ticks.map((value, k) => (
            <g key={value}>
              <line
                x1={LEFT}
                x2={W - RIGHT}
                y1={y(value)}
                y2={y(value)}
                stroke="var(--af-color-line)"
                strokeDasharray={k === 0 ? undefined : "2 4"}
              />
              <text x={LEFT - 8} y={y(value) + 4} textAnchor="end">
                {format(value)}
              </text>
            </g>
          ))}
          {references.map((ref) => (
            <g
              key={`${ref.value}-${ref.label}`}
              className="af-timeseries-reference"
              data-tone={ref.tone}
            >
              <line
                x1={LEFT}
                x2={W - RIGHT}
                y1={y(ref.value)}
                y2={y(ref.value)}
                strokeDasharray="5 4"
              />
              <text x={W - RIGHT - 4} y={y(ref.value) - 5} textAnchor="end">
                {ref.label}
              </text>
            </g>
          ))}
          {selection ? (
            <rect
              className="af-timeseries-brush"
              x={LEFT + slot * Math.min(selection.from, selection.to)}
              y={TOP}
              width={slot * (Math.abs(selection.to - selection.from) + 1)}
              height={BASE - TOP}
            />
          ) : null}
          {drawn.map((s) =>
            segments(s.values).map((run) => (
              <g key={`${s.id}-${run[0]?.[0]}`}>
                {s.variant === "ghost" || s.variant === "context" || split ? null : (
                  <path
                    d={`${path(run)} L${run[run.length - 1]?.[0].toFixed(1)} ${BASE} L${run[0]?.[0].toFixed(1)} ${BASE} Z`}
                    fill={TONE[s.tone]}
                    opacity={min === 0 ? 0.1 : 0.05}
                  />
                )}
                <path
                  d={path(run)}
                  fill="none"
                  stroke={
                    s.variant === "ghost"
                      ? "var(--af-color-control-border)"
                      : s.variant === "context"
                        ? "var(--af-color-line-strong)"
                        : TONE[s.tone]
                  }
                  strokeWidth={s.variant === "ghost" || s.variant === "context" ? 1.5 : 2.25}
                  strokeDasharray={s.variant === "ghost" ? "4 4" : undefined}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
            )),
          )}
          {ends.map(({ s, at }) => (
            <text
              key={s.id}
              className="af-timeseries-end"
              data-variant={s.variant ?? "line"}
              x={W - RIGHT + 8}
              y={at + 4}
              textAnchor="start"
            >
              {s.label.length > 16 ? `${s.label.slice(0, 15)}...` : s.label}
            </text>
          ))}
          {main
            ? weak.map((index) => {
                const value = main.values[index];
                if (value === null || value === undefined) return null;
                return (
                  <circle
                    key={index}
                    className="af-timeseries-weak"
                    cx={x(index)}
                    cy={y(value)}
                    r="3.5"
                    stroke={TONE[main.tone]}
                  />
                );
              })
            : null}
          {strip ? (
            <g className="af-timeseries-strip">
              {strip.values.map((value, index) => {
                const h = (value / stripMax) * (STRIP_BASE - STRIP_TOP);
                return (
                  <rect
                    key={buckets[index] ?? index}
                    x={x(index) - slot * 0.3}
                    y={STRIP_BASE - h}
                    width={slot * 0.6}
                    height={Math.max(h, 0.5)}
                    rx="1"
                    data-active={index === active ? "" : undefined}
                  />
                );
              })}
              <line
                x1={LEFT}
                x2={W - RIGHT}
                y1={STRIP_BASE}
                y2={STRIP_BASE}
                stroke="var(--af-color-line)"
              />
              <text x={LEFT - 8} y={STRIP_BASE} textAnchor="end">
                {strip.label}
              </text>
            </g>
          ) : null}
          {active !== null ? (
            <g className="af-timeseries-crosshair">
              <line x1={x(active)} x2={x(active)} y1={TOP} y2={strip ? STRIP_BASE : BASE} />
              {series.map((s) => {
                const value = s.values[active];
                if (value === null || value === undefined) return null;
                return (
                  <circle
                    key={s.id}
                    cx={x(active)}
                    cy={y(value)}
                    r={s.variant === "ghost" || s.variant === "context" ? 3 : 4.5}
                    data-variant={s.variant ?? "line"}
                    fill={
                      s.variant === "ghost"
                        ? "var(--af-color-surface)"
                        : s.variant === "context"
                          ? "var(--af-color-line-strong)"
                          : TONE[s.tone]
                    }
                  />
                );
              })}
            </g>
          ) : null}
          {buckets.map((bucket, index) =>
            index % spaced === 0 ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: bucket labels may repeat across days
              <text key={index} x={x(index)} y={axisY} textAnchor="middle">
                {bucket}
              </text>
            ) : null,
          )}
        </svg>
        <div
          className={cx(
            "af-chart-tooltip",
            active !== null && active > n * 0.6 && "af-chart-tooltip--end",
          )}
          role="status"
          hidden={active === null}
          style={active === null ? undefined : { left: `${((x(active) / W) * 100).toFixed(2)}%` }}
        >
          {active === null ? null : (
            <>
              <span className="af-chart-tooltip-head">
                {buckets[active]}
                {partialFrom !== undefined && active >= partialFrom ? ", partial" : ""}
              </span>
              {(endLabels
                ? [...series].sort((a, b) => (b.values[active] ?? -1) - (a.values[active] ?? -1))
                : series
              ).map((s) => {
                const value = s.values[active];
                return (
                  <span
                    key={s.id}
                    className="af-chart-tooltip-row"
                    data-variant={s.variant ?? "line"}
                  >
                    <span>
                      <i
                        data-tone={s.variant === "context" ? "faint" : s.tone}
                        data-mark={s.variant === "ghost" ? "dash" : "line"}
                      />
                      {s.label}
                    </span>
                    <b>{value === null || value === undefined ? "-" : format(value)}</b>
                  </span>
                );
              })}
              {strip ? (
                <span className="af-chart-tooltip-row af-chart-tooltip-foot">
                  <span>{strip.label}</span>
                  <b>{(strip.values[active] ?? 0).toLocaleString("en-US")}</b>
                </span>
              ) : null}
              {detail?.(active)}
            </>
          )}
        </div>
      </figure>
    </div>
  );
}
