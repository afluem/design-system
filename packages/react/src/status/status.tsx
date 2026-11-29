import type * as React from "react";
import { Icon, type IconName } from "../internal/icon";

export type StatusKind = "ok" | "warn" | "fail" | "info" | "unknown";

const ICON: Record<StatusKind, IconName> = {
  ok: "ok",
  warn: "warn",
  fail: "fail",
  info: "info",
  unknown: "draft",
};

export interface StatusProps {
  /** ok is 2xx and success, warn is 4xx and attention, fail is 5xx and failure. */
  status: StatusKind;
  /** The word. Status is never color alone. */
  children: React.ReactNode;
}

export function Status({ status, children }: StatusProps) {
  return (
    <span className={status === "unknown" ? "af-status" : `af-status af-status--${status}`}>
      <Icon name={ICON[status]} size={14} />
      {children}
    </span>
  );
}
