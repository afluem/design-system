import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface DeltaProps {
  /** The change against the previous period, signed: -0.3 for a rate that fell 0.3 points. */
  value: number;
  /** "pt" for a rate, whose change is in percentage points; "%" for a count, whose change is relative. */
  unit: "pt" | "%";
  /** The direction that is good for this metric: "up" for Delivered, "down" for Returned. Leave it off when neither is, as for Sent. */
  better?: "up" | "down";
  /** Decimals shown. */
  digits?: number;
  /** Drops the ground of a change that is neither good nor bad, for a table full of them. */
  quiet?: boolean;
  className?: string;
}

/**
 * A change against the previous period: an arrow, the size of the change and its unit.
 * It takes ok or fail only when the metric says which direction is good, so Sent going
 * down stays neutral while Returned going up fails. The direction is also said in words.
 */
export function Delta({ value, unit, better, digits = 1, quiet = false, className }: DeltaProps) {
  const size = Math.abs(value).toFixed(digits);
  const direction = Number(size) === 0 ? "flat" : value > 0 ? "up" : "down";
  const tone = direction === "flat" || !better ? "flat" : direction === better ? "ok" : "fail";
  const word = { up: "Up", down: "Down", flat: "No change" }[direction];
  return (
    <span className={cx("af-delta", `af-delta--${tone}`, quiet && "af-delta--quiet", className)}>
      <Icon
        name={direction === "up" ? "arrowUp" : direction === "down" ? "arrowDown" : "minus"}
        size={12}
      />
      <span className="af-sr">{word} </span>
      {unit === "%" ? `${size}%` : `${size} pt`}
    </span>
  );
}
