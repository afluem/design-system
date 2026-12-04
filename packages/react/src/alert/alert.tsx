import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { type AlertDrawing, BOX, DRAWINGS } from "./drawings.ts";

export interface AlertProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** "info" tells, "warn" will cost something if ignored, "fail" is costing it now. */
  tone?: "info" | "warn" | "fail";
  /** The fact, in one sentence; `AlertMark` circles the words that carry it. */
  title: React.ReactNode;
  /** The consequence, and a link to where it is fixed. */
  children?: React.ReactNode;
  /** One button at the end that goes to the fix: "Open queue". */
  action?: React.ReactNode;
}

/** One line a page shows about something outside it that affects it. */
export function Alert({ tone = "info", title, children, action, className, ...rest }: AlertProps) {
  const drawing: AlertDrawing = DRAWINGS[tone];
  return (
    <div
      role={tone === "fail" ? "alert" : "status"}
      {...rest}
      className={cx(
        "af-alert",
        tone !== "info" && `af-alert--${tone}`,
        action ? "af-alert--action" : undefined,
        className,
      )}
    >
      <svg viewBox={BOX} aria-hidden="true">
        <path d={drawing.d} />
        {drawing.dot ? <circle cx={drawing.dot[0]} cy={drawing.dot[1]} r={drawing.dot[2]} /> : null}
      </svg>
      <div>
        <p>
          <b>{title}</b>
        </p>
        {children ? <small>{children}</small> : null}
      </div>
      {action ? <div className="af-alert-action">{action}</div> : null}
    </div>
  );
}

export interface AlertMarkProps extends React.ComponentProps<"mark"> {
  /** Two or three words of the title: the number, the state or the name the alert is about. */
  children: React.ReactNode;
}

/** The brush circle around the words of an alert's title that carry the fact; one per alert. */
export function AlertMark({ className, ...rest }: AlertMarkProps) {
  return <mark {...rest} className={cx("af-alert-mark", className)} />;
}
