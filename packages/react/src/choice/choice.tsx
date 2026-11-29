"use client";

import type * as React from "react";
import { useId } from "react";
import { cx } from "../internal/cx.ts";

export interface CheckboxProps extends Omit<React.ComponentProps<"input">, "type" | "children"> {
  label: React.ReactNode;
  /** One line under the label. */
  hint?: React.ReactNode;
}

/** A choice that waits for Save. For one that applies at once, use `Switch`. */
export function Checkbox({ label, hint, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx("af-check", className)}>
      <input type="checkbox" {...rest} />
      <span>
        {label}
        {hint ? <small>{hint}</small> : null}
      </span>
    </label>
  );
}

export interface RadioOption<Value extends string> {
  value: Value;
  label: React.ReactNode;
  hint?: React.ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps<Value extends string>
  extends Omit<React.ComponentProps<"fieldset">, "onChange" | "children"> {
  /** The question the options answer: "Consent", "Suppress after". */
  label: React.ReactNode;
  value: Value;
  onValueChange: (value: Value) => void;
  options: RadioOption<Value>[];
  name?: string;
}

/** One answer out of a few, each with room for a line of explanation. It waits for Save. */
export function RadioGroup<Value extends string>({
  label,
  value,
  onValueChange,
  options,
  name,
  className,
  ...rest
}: RadioGroupProps<Value>) {
  const generated = useId();
  return (
    <fieldset {...rest} className={cx("af-choices", className)}>
      <legend className="af-field-label">{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="af-check">
          <input
            type="radio"
            name={name ?? generated}
            value={option.value}
            checked={option.value === value}
            disabled={option.disabled}
            onChange={() => onValueChange(option.value)}
          />
          <span>
            {option.label}
            {option.hint ? <small>{option.hint}</small> : null}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export interface SwitchProps
  extends Omit<React.ComponentProps<"input">, "type" | "children" | "onChange" | "checked"> {
  label: React.ReactNode;
  /** What turning it on does, in one line. */
  hint?: React.ReactNode;
  checked: boolean;
  /** Called on every flip: a switch applies at once, with no Save. */
  onCheckedChange: (checked: boolean) => void;
}

export function Switch({ label, hint, checked, onCheckedChange, className, ...rest }: SwitchProps) {
  return (
    <label className={cx("af-switch", className)}>
      <span>
        {label}
        {hint ? <small>{hint}</small> : null}
      </span>
      <input
        type="checkbox"
        role="switch"
        aria-checked={checked}
        checked={checked}
        onChange={(event) => onCheckedChange(event.target.checked)}
        {...rest}
      />
    </label>
  );
}
