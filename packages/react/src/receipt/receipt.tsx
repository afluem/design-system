import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface ReceiptNote {
  /** A line under a reply: "certificate trusted, expires 2026-12-28". */
  text: string;
  /** Colors the whole note when it is a verdict on the line above. */
  tone?: "ok" | "warn" | "fail";
}

export interface ReceiptLine {
  /** "C" is what this side sent, "S" what the server replied. */
  from: "C" | "S";
  /** The command or the reply, as sent: "EHLO probe.example.net", "421 4.7.0 Too many connections". */
  text: string;
  /** How long the step took, in milliseconds. A step without a timing shows none. */
  ms?: number;
  notes?: ReceiptNote[];
}

export interface ReceiptProps extends Omit<React.ComponentProps<"figure">, "children" | "title"> {
  /** What the session reached: "mx1.example.net:25". */
  target: string;
  /** The left word of the head: "Session receipt", "Attempt 3". */
  title?: string;
  /** Oldest first. A stage that never ran is absent, not zero. */
  lines: ReceiptLine[];
  /** Prints the sum of the timings under a dashed rule. */
  total?: boolean;
}

const ms = (value: number) => `${value.toFixed(1)}ms`;

/** One SMTP session as a counter receipt: what was sent, what came back, and how long each step took. */
export function Receipt({
  target,
  title = "Session receipt",
  lines,
  total = true,
  className,
  ...rest
}: ReceiptProps) {
  const column = Math.max(40, ...lines.map((line) => line.text.length + 6));
  const times = lines.flatMap((line) => (line.ms === undefined ? [] : [line.ms]));
  const sum = times.reduce((a, b) => a + b, 0);
  const width = Math.max(...[...times, sum].map((t) => ms(t).length), 6);
  return (
    <figure aria-label={`${title} for ${target}`} {...rest} className={cx("af-receipt", className)}>
      <figcaption className="af-receipt-head">
        <span>{title}</span>
        <span>{target}</span>
      </figcaption>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a receipt scrolls sideways on a phone; the keyboard must reach it */}
      <pre tabIndex={0}>
        {lines.map((line, at) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lines are a fixed transcript
          <span key={at}>
            <span className={line.from === "C" ? "af-c" : "af-s"}>{line.from}:</span>{" "}
            {line.ms === undefined ? line.text : line.text.padEnd(column - 3)}
            {line.ms === undefined ? null : (
              <span className="af-dim">{ms(line.ms).padStart(width)}</span>
            )}
            {"\n"}
            {line.notes?.map((note) => (
              <span key={note.text}>
                {"   "}
                <span className={note.tone ? `af-${note.tone}` : undefined}>{note.text}</span>
                {"\n"}
              </span>
            ))}
          </span>
        ))}
        {total && times.length > 0 ? (
          <span className="af-receipt-total">
            {`${" ".repeat(column)}${"-".repeat(width)}\n${" ".repeat(column)}${ms(sum).padStart(width)}`}
          </span>
        ) : null}
      </pre>
    </figure>
  );
}
