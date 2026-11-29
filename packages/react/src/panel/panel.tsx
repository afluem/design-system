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
