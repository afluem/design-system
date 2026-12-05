"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useEffect, useState } from "react";
import { cx } from "../internal/cx.ts";

export interface TimestampProps {
  /** The moment, as ISO 8601: "2026-12-04T21:52:58Z". */
  value: string;
  /** How it reads on the page; defaults to the UTC time, "21:52:58". */
  children?: string;
  /** The clock "ago" counts from; defaults to now. Set it in tests and stories. */
  now?: number;
  /**
   * A plain `time` whose title carries the same three lines, with no button: for a time inside
   * a link, such as a `LinkList` row, where a second control would nest in the first.
   */
  plain?: boolean;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** How long ago or how soon: "12s ago", "4 min ago", "in 3h 10m". */
export function relativeTime(at: number, now: number): string {
  const s = Math.round((now - at) / 1000);
  const a = Math.abs(s);
  const text =
    a < 60
      ? `${a}s`
      : a < 3600
        ? `${Math.round(a / 60)} min`
        : a < 86_400
          ? `${Math.floor(a / 3600)}h ${pad(Math.round((a % 3600) / 60))}m`
          : `${Math.round(a / 86_400)} d`;
  return s >= 0 ? `${text} ago` : `in ${text}`;
}

/**
 * A time in UTC, as the console prints it, that tells on hover and focus the full date in UTC,
 * the reader's local time and how long ago it was.
 */
export function Timestamp({ value, children, now, plain = false, className }: TimestampProps) {
  const at = Date.parse(value);
  const [clock, setClock] = useState(now ?? at);
  useEffect(() => {
    setClock(now ?? Date.now());
  }, [now]);
  const d = new Date(at);
  const shown =
    children ?? `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
  const utc = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "UTC",
  }).format(d);
  const local = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(d);
  if (plain)
    return (
      <time
        dateTime={value}
        title={`${utc} UTC\n${local}\n${relativeTime(at, clock)}`}
        className={cx("af-timestamp", className)}
      >
        {shown}
      </time>
    );
  return (
    <BaseTooltip.Root onOpenChange={(open) => open && now === undefined && setClock(Date.now())}>
      <BaseTooltip.Trigger
        delay={400}
        render={<button type="button" className={cx("af-timestamp", className)} />}
      >
        <time dateTime={value}>{shown}</time>
      </BaseTooltip.Trigger>
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner sideOffset={8} className="af-tooltip-positioner">
          <BaseTooltip.Popup className="af-tooltip-popup af-timestamp-tip">
            <span>{utc} UTC</span>
            <span>{local}</span>
            <span>{relativeTime(at, clock)}</span>
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
