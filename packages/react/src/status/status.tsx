import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon, type IconName } from "../internal/icon.tsx";

export type StatusKind = "ok" | "warn" | "fail" | "info" | "unknown";

const ICON: Record<StatusKind, IconName> = {
  ok: "ok",
  warn: "warn",
  fail: "fail",
  info: "info",
  unknown: "draft",
};

export interface StatusProps extends React.ComponentProps<"span"> {
  /** ok is 2xx and success, warn is 4xx and attention, fail is 5xx and failure. */
  status: StatusKind;
  /** The word. Status is never color alone. */
  children: React.ReactNode;
}

export function Status({ status, children, className, ...rest }: StatusProps) {
  return (
    <span
      {...rest}
      className={cx("af-status", status !== "unknown" && `af-status--${status}`, className)}
    >
      <Icon name={ICON[status]} size={14} />
      {children}
    </span>
  );
}
