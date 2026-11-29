import type * as React from "react";
import { Icon } from "../internal/icon";

export type FilterChipProps =
  | {
      /** An offered filter: "+ Domain". Open your filter menu from `onClick`. */
      label: string;
      value?: undefined;
      onClick?: () => void;
      onRemove?: undefined;
    }
  | {
      /** An applied filter: "Status is Deferred", with a remove button. */
      label: string;
      value: React.ReactNode;
      onRemove: () => void;
      onClick?: undefined;
    };

export function FilterChip(props: FilterChipProps) {
  if (props.value === undefined) {
    return (
      <button type="button" className="af-chip" onClick={props.onClick}>
        <Icon name="plus" size={14} />
        {props.label}
      </button>
    );
  }
  return (
    <span className="af-chip af-chip--active">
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
