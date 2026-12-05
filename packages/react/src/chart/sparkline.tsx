import { cx } from "../internal/cx.ts";

export type ChartTone = "neutral" | "faint" | "airmail" | "ok" | "warn" | "fail";

export const TONE: Record<ChartTone, string> = {
  neutral: "var(--af-color-control-border)",
  faint: "var(--af-color-line-strong)",
  airmail: "var(--af-color-airmail-text)",
  ok: "var(--af-color-ok-solid)",
  warn: "var(--af-color-warn-solid)",
  fail: "var(--af-color-fail-solid)",
};

export interface SparklineProps {
  /** Oldest first. At least two values. */
  values: number[];
  /** The series' color: `neutral` by default, a status color for a status. */
  tone?: ChartTone;
  className?: string;
}

const WIDTH = 84;
const TOP = 2;
const BOTTOM = 22;

/**
 * The shape of a number over time, beside the number itself. It is decoration:
 * hidden from assistive technology, so the value and its change must be in text.
 * Inside a `Metric`, hovering the metric replays the series from the oldest value.
 */
export function Sparkline({ values, tone = "neutral", className }: SparklineProps) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * WIDTH;
    const y = BOTTOM - ((value - min) / span) * (BOTTOM - TOP);
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  const line = `M${points.join(" L")}`;
  const last = points[points.length - 1]?.split(" ") ?? ["0", "0"];
  return (
    <svg viewBox={`0 0 ${WIDTH} 24`} aria-hidden="true" className={cx("af-sparkline", className)}>
      <g className="af-sparkline-trace">
        <path d={`${line} L ${WIDTH} 24 L 0 24 Z`} fill={TONE[tone]} opacity="0.12" />
        <path d={line} fill="none" stroke={TONE[tone]} strokeWidth="1.5" strokeLinejoin="round" />
      </g>
      <circle className="af-sparkline-dot" cx={last[0]} cy={last[1]} r="2.2" fill={TONE[tone]} />
    </svg>
  );
}
