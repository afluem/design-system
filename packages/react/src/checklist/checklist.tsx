import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export type CheckStatus = "ok" | "warn" | "fail";

export interface Check {
  id: string;
  status: CheckStatus;
  /** What was checked; for a warning or a failure, what is wrong: "HTML is 98 KB". */
  title: React.ReactNode;
  /** The evidence, and for a problem the way out. */
  detail?: React.ReactNode;
  /** The measured value, at the end of the row: "29", "8.2:1", "RFC 8058". */
  value?: React.ReactNode;
  /** One action that fixes it. */
  action?: React.ReactNode;
}

export interface CheckGroup {
  id: string;
  /** "Content", "Links and images", "Deliverability", "Rendering". */
  title: string;
  checks: Check[];
}

export interface ChecklistProps extends Omit<React.ComponentProps<"section">, "children"> {
  /** Names the list for assistive technology: "Validation". */
  label: string;
  groups: CheckGroup[];
  /** What was checked and when: "Version 3, 14:31". */
  meta?: React.ReactNode;
  /** Runs the checks again. */
  action?: React.ReactNode;
}

const WORD: Record<CheckStatus, string> = { ok: "Passed", warn: "Warning", fail: "Failed" };

/** How many checks passed, warned and failed, in the words the summary uses. */
export function countChecks(groups: CheckGroup[]): Record<CheckStatus, number> {
  const count = { ok: 0, warn: 0, fail: 0 };
  for (const group of groups) for (const check of group.checks) count[check.status] += 1;
  return count;
}

/**
 * Every check on one thing, grouped, with the count on top. A failed check blocks approval;
 * a warning does not. Each row says its result in words, not only in color.
 */
export function Checklist({ label, groups, meta, action, className, ...rest }: ChecklistProps) {
  const count = countChecks(groups);
  return (
    <section {...rest} className={cx("af-panel", "af-checklist", className)} aria-label={label}>
      <section>
        <div className="af-panel-row">
          <b className="af-text-heading">
            <span className="af-ok">{count.ok} passed</span>,{" "}
            <span className={count.warn > 0 ? "af-warn" : undefined}>
              {count.warn} {count.warn === 1 ? "warning" : "warnings"}
            </span>
            , <span className={count.fail > 0 ? "af-fail" : undefined}>{count.fail} failed</span>
          </b>
          {action}
        </div>
        {meta ? <p className="af-panel-note">{meta}</p> : null}
      </section>
      {groups.map((group) => (
        <div key={group.id} className="af-checklist-group">
          <h3>
            {group.title}{" "}
            <span>
              {group.checks.length}{" "}
              <span className="af-sr">{group.checks.length === 1 ? "check" : "checks"}</span>
            </span>
          </h3>
          {group.checks.map((check) => (
            <div key={check.id} className="af-checklist-row">
              <span className={`af-${check.status}`}>
                <Icon name={check.status} />
                <span className="af-sr">{WORD[check.status]}: </span>
              </span>
              <div>
                {check.status === "ok" ? check.title : <b>{check.title}</b>}
                {check.detail ? <small>{check.detail}</small> : null}
                {check.action}
              </div>
              <span>{check.value}</span>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
