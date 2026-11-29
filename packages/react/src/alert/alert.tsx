import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface AlertProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** "info" tells, "warn" will cost something if ignored, "fail" is costing it now. */
  tone?: "info" | "warn" | "fail";
  /** The fact, in one sentence. */
  title: React.ReactNode;
  /** The consequence, and a link to where it is fixed. */
  children?: React.ReactNode;
}

/** One line a page shows about something outside it that affects it. */
export function Alert({ tone = "info", title, children, className, ...rest }: AlertProps) {
  return (
    <div
      role={tone === "fail" ? "alert" : "status"}
      {...rest}
      className={cx("af-alert", tone !== "info" && `af-alert--${tone}`, className)}
    >
      <Icon name={tone === "info" ? "about" : tone} />
      <div>
        <p>
          <b>{title}</b>
        </p>
        {children ? <small>{children}</small> : null}
      </div>
    </div>
  );
}
