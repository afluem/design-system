import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon, type IconName } from "../internal/icon.tsx";

export type TimelineStatus = "ok" | "warn" | "fail" | "waiting" | "pending";

export interface TimelineItem {
  id: string;
  /** How the stage went. "waiting" is a stage that ran and holds; "pending" has not run yet. */
  status?: TimelineStatus;
  /** Replaces the status mark with who did it: an `Avatar`, for a history of people and agents. */
  lead?: React.ReactNode;
  /** What happened, with its reply code when there is one: "Attempt 1: 421 4.7.0". */
  title: React.ReactNode;
  detail?: React.ReactNode;
  /** When, to the precision the list needs. */
  time?: React.ReactNode;
}

export interface TimelineProps extends Omit<React.ComponentProps<"ol">, "children"> {
  /** Oldest first. A stage that never ran is absent. */
  items: TimelineItem[];
  /** Drops the padding, inside a `PanelSection`. */
  flush?: boolean;
}

const ICON: Record<TimelineStatus, IconName | null> = {
  ok: "check",
  warn: "warn",
  fail: "x",
  waiting: "info",
  pending: null,
};

const WORD: Record<TimelineStatus, string> = {
  ok: "Done",
  warn: "Warning",
  fail: "Failed",
  waiting: "Waiting",
  pending: "Not yet",
};

/** One record's history as stages, each with what was said and when. */
export function Timeline({ items, flush = false, className, ...rest }: TimelineProps) {
  return (
    <ol {...rest} className={cx("af-timeline", flush && "af-timeline--flush", className)}>
      {items.map((item) => {
        const status = item.status ?? "waiting";
        const icon = ICON[status];
        return (
          <li key={item.id}>
            {item.lead ?? (
              <span
                className={cx(
                  "af-timeline-mark",
                  status !== "waiting" && `af-timeline-mark--${status}`,
                )}
              >
                {icon ? <Icon name={icon} size={12} /> : null}
                <span className="af-sr">{WORD[status]}: </span>
              </span>
            )}
            <div className="af-timeline-body">
              <b>{item.title}</b>
              {item.detail ? <p>{item.detail}</p> : null}
            </div>
            {item.time ? <time>{item.time}</time> : null}
          </li>
        );
      })}
    </ol>
  );
}
