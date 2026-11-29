import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface PanelProps extends React.ComponentProps<"aside"> {
  /** Names the panel for assistive technology: "Message facts". */
  label: string;
}

/** The side of a detail page: the record's facts, in titled sections. */
export function Panel({ label, className, ...rest }: PanelProps) {
  return <aside {...rest} className={cx("af-panel", className)} aria-label={label} />;
}

export interface PanelRowProps extends Omit<React.ComponentProps<"div">, "children"> {
  label: React.ReactNode;
  /** A quieter second line under the label: the name of the thing, a condition. */
  note?: React.ReactNode;
  /** The value, or the one control of the row. */
  children?: React.ReactNode;
}

/** One setting or fact of a section: its name at the left, its value or control at the right. */
export function PanelRow({ label, note, children, className, ...rest }: PanelRowProps) {
  return (
    <div {...rest} className={cx("af-panel-row", className)}>
      <span>
        {label}
        {note ? (
          <>
            <br />
            <small className="af-panel-note">{note}</small>
          </>
        ) : null}
      </span>
      {children}
    </div>
  );
}

export interface PanelSectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode;
}

export function PanelSection({ title, children, ...rest }: PanelSectionProps) {
  return (
    <section {...rest}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
