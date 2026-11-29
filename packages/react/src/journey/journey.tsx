"use client";

import type * as React from "react";
import { Avatar } from "../avatar/avatar.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface JourneyProps extends React.ComponentProps<"section"> {
  /** Names the diagram for assistive technology: the journey's name. */
  label: string;
}

/** The canvas of one journey: its steps from the trigger down, joined by edges. */
export function Journey({ label, className, children, ...rest }: JourneyProps) {
  return (
    <section {...rest} className={cx("af-journey", className)} aria-label={label}>
      <div className="af-flow">{children}</div>
    </section>
  );
}

export interface JourneyFact {
  /** The number, set bold: "1,225". */
  value?: React.ReactNode;
  /** What it counts: "sent", "delivered", "here now". */
  label: React.ReactNode;
  /** Marks contacts waiting in this step right now, with the airmail dot. */
  here?: boolean;
}

export interface JourneyNodeProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** "Trigger", "Send", "Wait", "Branch". */
  kind: string;
  /** Who last shaped the step: "agent", or a person's name. */
  by: "agent" | (string & {});
  title: React.ReactNode;
  detail?: React.ReactNode;
  facts?: JourneyFact[];
  selected?: boolean;
  /** Makes the whole node one button that selects it. */
  onSelect?: () => void;
}

export function JourneyNode({
  kind,
  by,
  title,
  detail,
  facts,
  selected = false,
  onSelect,
  className,
  ...rest
}: JourneyNodeProps) {
  return (
    <div {...rest} className={cx("af-node", selected && "af-node--selected", className)}>
      <div className="af-node-head">
        {kind}
        {by === "agent" ? <Avatar kind="agent" /> : <Avatar kind="person" name={by} />}
      </div>
      <div className="af-node-body">
        <b>
          {onSelect ? (
            <button
              type="button"
              className="af-node-select"
              aria-pressed={selected}
              onClick={onSelect}
            >
              {title}
            </button>
          ) : (
            title
          )}
        </b>
        {detail ? <small>{detail}</small> : null}
      </div>
      {facts && facts.length > 0 ? (
        <div className="af-node-foot">
          {facts.map((fact, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list of facts; the position is its identity
            <span key={index} className={fact.here ? "af-node-here" : undefined}>
              {fact.value === undefined ? null : (
                <>
                  <b>{fact.value}</b>{" "}
                </>
              )}
              {fact.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** The line from one step to the next. */
export function JourneyEdge() {
  return <div className="af-edge" aria-hidden="true" />;
}

/** Where a journey splits. It follows the branch step directly, with a `JourneyPath` per answer. */
export function JourneyBranch({ className, ...rest }: React.ComponentProps<"div">) {
  return <div {...rest} className={cx("af-branch", className)} />;
}

export interface JourneyPathProps extends React.ComponentProps<"div"> {
  /** The answer and how many took it: "Yes, 188". */
  label: React.ReactNode;
}

export function JourneyPath({ label, children, ...rest }: JourneyPathProps) {
  return (
    <div {...rest}>
      <span className="af-tag af-branch-label">{label}</span>
      {children}
    </div>
  );
}

export interface JourneyExitProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Why contacts leave here: "Leave the series". */
  label: React.ReactNode;
  count?: React.ReactNode;
}

/** The end of a path: contacts leave the journey here. */
export function JourneyExit({ label, count, className, ...rest }: JourneyExitProps) {
  return (
    <div {...rest} className={cx("af-exit", className)}>
      {label}
      {count === undefined ? null : <span className="af-mono af-muted">{count}</span>}
    </div>
  );
}

/** Adds a step at the end of a path. A dashed border on a control means "add". */
export function JourneyAdd({
  label = "Add a step",
  className,
  ...rest
}: { label?: string } & Omit<React.ComponentProps<"button">, "children" | "aria-label">) {
  return (
    <button type="button" {...rest} className={cx("af-add", className)} aria-label={label}>
      <Icon name="plus" size={14} />
    </button>
  );
}
