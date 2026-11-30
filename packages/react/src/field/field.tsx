"use client";

import type * as React from "react";
import { createContext, useContext, useId } from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

interface FieldContextValue {
  id: string;
  /** The id of the label, for a control whose list hides the rest of the page while open. */
  labelId: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/** The wiring a control needs from its `Field`: the id the label points at, and its message. */
export function useField(): FieldContextValue | null {
  return useContext(FieldContext);
}

export interface FieldProps extends Omit<React.ComponentProps<"div">, "children"> {
  label: React.ReactNode;
  /** Marks the field and its control as required; the label says "Required". */
  required?: boolean;
  /** What to enter and why, under the control. */
  help?: React.ReactNode;
  /** What is wrong and how to fix it. It replaces the help: a field shows one or the other. */
  error?: React.ReactNode;
  /** One control: `Input` or `Select`. */
  children: React.ReactNode;
}

/** A label above, one control, and a help or an error below, never both. */
export function Field({
  label,
  required = false,
  help,
  error,
  className,
  children,
  ...rest
}: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const invalid = Boolean(error);
  const describedBy = error || help ? messageId : undefined;
  return (
    <div {...rest} className={cx("af-field", className)}>
      <label className="af-field-label" htmlFor={id} id={`${id}-label`}>
        {label}
        {required ? <small>Required</small> : null}
      </label>
      <FieldContext.Provider value={{ id, labelId: `${id}-label`, describedBy, invalid, required }}>
        {children}
      </FieldContext.Provider>
      {error ? (
        <span className="af-field-error" id={messageId}>
          <Icon name="fail" size={14} />
          {error}
        </span>
      ) : help ? (
        <span className="af-field-help" id={messageId}>
          {help}
        </span>
      ) : null}
    </div>
  );
}

export interface InputProps
  extends Omit<React.ComponentProps<"input">, "prefix" | "className" | "size"> {
  /** Sets the value in mono: hosts, addresses, ids, numbers. */
  mono?: boolean;
  /** A fixed part before the value, such as "https://". */
  prefix?: React.ReactNode;
  /** A unit after the value, such as "msg/min". */
  suffix?: React.ReactNode;
  className?: string;
}

/** A text field. Inside a `Field` it takes its id, its message and its invalid state from it. */
export function Input({ mono = false, prefix, suffix, className, ...rest }: InputProps) {
  const field = useField();
  const invalid =
    field?.invalid || rest["aria-invalid"] === true || rest["aria-invalid"] === "true";
  return (
    <div
      className={cx("af-input", mono && "af-input--mono", className)}
      data-invalid={invalid ? "" : undefined}
    >
      {prefix ? <span className="af-input-affix">{prefix}</span> : null}
      <input
        id={field?.id}
        aria-describedby={field?.describedBy}
        aria-invalid={invalid || undefined}
        required={field?.required || undefined}
        {...rest}
      />
      {suffix ? <span className="af-input-affix af-input-affix--end">{suffix}</span> : null}
    </div>
  );
}

export interface SelectProps extends Omit<React.ComponentProps<"select">, "className" | "size"> {
  className?: string;
}

/** A native select: the platform's own list, on every device. */
export function Select({ className, children, ...rest }: SelectProps) {
  const field = useField();
  return (
    <div
      className={cx("af-input", "af-input--select", className)}
      data-invalid={field?.invalid ? "" : undefined}
    >
      <select
        id={field?.id}
        aria-describedby={field?.describedBy}
        aria-invalid={field?.invalid || undefined}
        required={field?.required || undefined}
        {...rest}
      >
        {children}
      </select>
      <Icon name="chevronDown" />
    </div>
  );
}
