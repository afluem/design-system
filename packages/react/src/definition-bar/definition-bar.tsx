import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface DefinitionBarProps extends Omit<React.ComponentProps<"fieldset">, "aria-label"> {
  /** Names the group for assistive technology: "Report definition". */
  label: string;
}

/** The choices that define what a page shows, side by side in one box, each opening its own menu or picker. */
export function DefinitionBar({ label, className, children, ...rest }: DefinitionBarProps) {
  return (
    <fieldset {...rest} className={cx("af-definition-bar", className)}>
      <legend className="af-sr">{label}</legend>
      {children}
    </fieldset>
  );
}

export interface DefinitionItemProps extends Omit<React.ComponentProps<"button">, "value"> {
  /** What is chosen: "Dataset", "Split by". */
  label: string;
  /** The choice, as a person reads it: "Deliveries", "None". */
  value: React.ReactNode;
}

/**
 * One choice of a `DefinitionBar`: its name over its value and a chevron. It is a button;
 * give it to a `Menu.Trigger` or a picker as its `render`.
 */
export function DefinitionItem({ label, value, className, ...rest }: DefinitionItemProps) {
  return (
    <button type="button" {...rest} className={cx("af-definition-item", className)}>
      <span className="af-definition-label">{label}</span>
      <span className="af-definition-value">
        {value}
        <Icon name="chevronDown" size={14} className="af-definition-chevron" />
      </span>
    </button>
  );
}
