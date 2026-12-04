import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";
import type { StatusKind } from "../status/status.tsx";

const ICON = { ok: "ok", warn: "warn", fail: "fail", info: "info", unknown: "draft" } as const;

export interface StatusLineProps extends Omit<React.ComponentProps<"p">, "title"> {
  /** The state of the whole, as a `Status` kind; its icon leads the line. */
  status: StatusKind;
  /** The answer, one sentence: "Mail is leaving, except to Microsoft 365." */
  title: React.ReactNode;
  /** What backs it, muted after it: "24 messages wait, the oldest for 4h 17m." */
  detail?: React.ReactNode;
}

/** The one sentence at the top of a page that answers whether things work, before any number. */
export function StatusLine({ status, title, detail, className, ...rest }: StatusLineProps) {
  return (
    <p {...rest} className={cx("af-status-line", `af-status-line--${status}`, className)}>
      <Icon name={ICON[status]} size={18} />
      <span>
        <b>{title}</b>
        {detail ? <> {detail}</> : null}
      </span>
    </p>
  );
}
