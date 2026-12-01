"use client";

import { Button } from "../button/button.tsx";
import { useLink } from "../link/link.tsx";

export interface LoadMoreProps {
  /** Rows on screen now. */
  shown: number;
  /** Rows the list holds with its search and filters. */
  total: number;
  /** The list holds more rows than `total`, which the server counted up to a limit: the count reads "10,000+" and Load more stays. */
  totalCapped?: boolean;
  /** Rows the next press adds. */
  step?: number;
  /** A real link to the longer list, so the URL keeps what is on screen. */
  href?: string;
  /** Used when there is no href. */
  onLoadMore?: () => void;
  /** While the next rows load: the button keeps its label and the focus. */
  loading?: boolean;
  /** Shows the J, K and Enter hint, for the list that `useRowNavigation` drives. */
  keysHint?: boolean;
}

const count = (n: number) => n.toLocaleString("en-US");

/** The foot of a list: how many rows are shown of how many, and a button that adds the next ones. */
export function LoadMore({
  shown,
  total,
  totalCapped = false,
  step = 25,
  href,
  onLoadMore,
  loading = false,
  keysHint = false,
}: LoadMoreProps) {
  const link = useLink();
  const visible = totalCapped ? shown : Math.min(shown, total);
  const next = totalCapped ? step : Math.min(step, total - visible);
  const label = `Load ${count(next)} more`;
  return (
    <>
      <span className="af-mono" role="status">
        {count(visible)} of {count(total)}
        {totalCapped ? "+" : null}
      </span>
      <span className="af-load-more">
        {keysHint ? (
          <span className="af-list-keys" aria-hidden="true">
            <span className="af-kbd">J</span>
            <span className="af-kbd">K</span>
            <span>move</span>
            <span className="af-kbd">Enter</span>
            <span>open</span>
          </span>
        ) : null}
        {next <= 0 ? null : href && !loading ? (
          <Button size="sm" render={(props) => link({ ...props, href })}>
            {label}
          </Button>
        ) : (
          <Button size="sm" loading={loading} onClick={onLoadMore}>
            {label}
          </Button>
        )}
      </span>
    </>
  );
}
