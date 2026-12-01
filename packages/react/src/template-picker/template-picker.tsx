"use client";

import type * as React from "react";
import { useId } from "react";
import { cx } from "../internal/cx.ts";

export type TemplateBlock =
  | "logo"
  | "bar"
  | "heading"
  | "text"
  | "image"
  | "button"
  | "columns"
  | "item"
  | "date";

export interface TemplateOption<Value extends string> {
  value: Value;
  /** The template's name: "Product update". */
  label: React.ReactNode;
  /** What it is for, in one line: "What shipped, one block per change". */
  hint?: React.ReactNode;
  /** The blocks from top to bottom, drawn as the thumbnail; empty draws a blank page. */
  blocks: TemplateBlock[];
}

export interface TemplatePickerProps<Value extends string>
  extends Omit<React.ComponentProps<"fieldset">, "onChange" | "children"> {
  /** The question the cards answer, read by screen readers: "Template". */
  label: React.ReactNode;
  value: Value;
  onValueChange: (value: Value) => void;
  options: TemplateOption<Value>[];
  name?: string;
}

function Thumb({ blocks }: { blocks: TemplateBlock[] }) {
  if (blocks.length === 0) {
    return <span className="af-template-thumb af-template-thumb--blank" aria-hidden="true" />;
  }
  return (
    <span className="af-template-thumb" aria-hidden="true">
      {blocks.map((block, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: blocks repeat and keep their order
        <span key={i} data-block={block} />
      ))}
    </span>
  );
}

/** A template to start from, each a card with a thumbnail of its blocks. Arrow keys move between them. */
export function TemplatePicker<Value extends string>({
  label,
  value,
  onValueChange,
  options,
  name,
  className,
  ...rest
}: TemplatePickerProps<Value>) {
  const generated = useId();
  return (
    <fieldset {...rest} className={cx("af-templates", className)}>
      <legend className="af-sr">{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="af-template">
          <input
            type="radio"
            className="af-sr"
            name={name ?? generated}
            value={option.value}
            checked={option.value === value}
            onChange={() => onValueChange(option.value)}
          />
          <Thumb blocks={option.blocks} />
          <b>{option.label}</b>
          {option.hint ? <small>{option.hint}</small> : null}
        </label>
      ))}
    </fieldset>
  );
}
