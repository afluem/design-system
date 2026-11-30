import { cx } from "../internal/cx.ts";

export interface LiveStateProps {
  /** live: the page refreshes while its range ends now; paused: the range is fixed; stale: the last refresh failed. */
  state: "live" | "paused" | "stale";
  /** When the data on screen was taken, or the fixed range: "14:32:05", "11-24 to 11-30". */
  at: string;
}

const WORD = { live: "Live", paused: "Paused", stale: "Stale" } as const;

/** Whether the numbers on the page keep updating, and as of when. */
export function LiveState({ state, at }: LiveStateProps) {
  return (
    <span className={cx("af-live", `af-live--${state}`)}>
      <span className="af-live-dot" aria-hidden="true" />
      {WORD[state]}, {at}
    </span>
  );
}
