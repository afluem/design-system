import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface ReplySampleProps {
  /** The cause in words: "Rate limited by receiver". */
  cause: React.ReactNode;
  /** The reply code and enhanced code: "421 4.7.28", or "no reply" for a connection that failed. */
  code: string;
  /** What the receiving server said, with addresses already replaced by the server. */
  text: string;
  /** One line under the text: "312 times, last at 14:31". */
  meta?: React.ReactNode;
  className?: string;
}

/** One reply a receiving server gave, as it gave it, under the cause it was sorted into. */
export function ReplySample({ cause, code, text, meta, className }: ReplySampleProps) {
  return (
    <figure className={cx("af-reply", className)}>
      <figcaption>
        <b>{cause}</b>
        <span>{code}</span>
      </figcaption>
      <code>{text}</code>
      {meta ? <small>{meta}</small> : null}
    </figure>
  );
}
