"use client";

import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export type FilterChipProps =
  | (Omit<React.ComponentProps<"button">, "value"> & {
      /** An offered filter: "+ Domain". It is a button: open your filter menu from it. */
      label: string;
      value?: undefined;
      onRemove?: undefined;
    })
  | {
      /** An applied filter: "Status is Deferred", with a remove button. */
      label: string;
      value: React.ReactNode;
      onRemove: () => void;
      className?: string;
    };

export function FilterChip(props: FilterChipProps) {
  if (props.value === undefined) {
    const { label, value: _value, onRemove: _onRemove, className, ...rest } = props;
    return (
      <button type="button" {...rest} className={cx("af-chip", className)}>
        <Icon name="plus" size={14} />
        {label}
      </button>
    );
  }
  return (
    <span className={cx("af-chip", "af-chip--active", props.className)}>
      <b>{props.label}</b> is {props.value}
      <button
        type="button"
        className="af-icon-button"
        aria-label={`Remove ${props.label} filter`}
        onClick={props.onRemove}
      >
        <Icon name="x" size={14} />
      </button>
    </span>
  );
}
