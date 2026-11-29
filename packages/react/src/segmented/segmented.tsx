"use client";

import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface SegmentedOption<Value extends string> {
  value: Value;
  label: React.ReactNode;
}

export interface SegmentedProps<Value extends string>
  extends Omit<React.ComponentProps<"fieldset">, "onChange"> {
  /** Names the group for assistive technology: "Range". */
  label: string;
  value: Value;
  onValueChange: (value: Value) => void;
  /** Two to four short choices; more belong in a select. */
  options: SegmentedOption<Value>[];
}

/** One choice out of a few, applied at once: a time range, a filter with two states. */
export function Segmented<Value extends string>({
  label,
  value,
  onValueChange,
  options,
  className,
  ...rest
}: SegmentedProps<Value>) {
  return (
    <fieldset {...rest} className={cx("af-segmented", className)}>
      <legend className="af-sr">{label}</legend>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => {
            if (option.value !== value) onValueChange(option.value);
          }}
        >
          {option.label}
        </button>
      ))}
    </fieldset>
  );
}
