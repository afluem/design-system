"use client";

import { useEffect, useState } from "react";
import { cx } from "../internal/cx.ts";

export interface LiveStateProps {
  /** live: the page refreshes while its range ends now; paused: the range is fixed; stale: the last refresh failed. */
  state: "live" | "paused" | "stale";
  /** When the data on screen was taken, or the fixed range: "14:32:05", "11-24 to 11-30". */
  at?: string;
  /** When the data on screen was taken, in ms: the state then counts "updated 12s ago" each second. */
  updatedAt?: number;
  /** Makes the state a button that pauses and resumes the live updates. */
  onToggle?: () => void;
}

const WORD = { live: "Live", paused: "Paused", stale: "Stale" } as const;

const since = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 2) return "updated just now";
  if (s < 60) return `updated ${s}s ago`;
  return `updated ${Math.round(s / 60)} min ago`;
};

/** Whether the numbers on the page keep updating, and as of when. */
export function LiveState({ state, at, updatedAt, onToggle }: LiveStateProps) {
  const [now, setNow] = useState(updatedAt ?? 0);
  useEffect(() => {
    if (updatedAt === undefined) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [updatedAt]);
  const when = updatedAt !== undefined && state !== "paused" ? since(now - updatedAt) : at;
  const body = (
    <>
      <span className="af-live-dot" aria-hidden="true" />
      {when ? `${WORD[state]}, ${when}` : WORD[state]}
    </>
  );
  if (!onToggle) return <span className={cx("af-live", `af-live--${state}`)}>{body}</span>;
  return (
    <button
      type="button"
      className={cx("af-live", `af-live--${state}`, "af-live--button")}
      aria-pressed={state !== "paused"}
      title={state === "paused" ? "Resume live updates" : "Pause live updates"}
      onClick={onToggle}
    >
      {body}
    </button>
  );
}
