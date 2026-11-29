import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface RubberStampProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** The verdict, one word: "Approved", "Delivered", "Returned". */
  children: React.ReactNode;
  /** The code or version the verdict is about: "250", "v3". */
  code?: React.ReactNode;
  tone?: "ok" | "warn" | "fail";
  /** 16px lettering, for a side panel. */
  size?: "md" | "sm";
}

/** A verdict on one thing, said once. Lists and tables use `Status`. */
export function RubberStamp({
  children,
  code,
  tone,
  size = "md",
  className,
  ...rest
}: RubberStampProps) {
  return (
    <span
      {...rest}
      className={cx(
        "af-rubber",
        tone && `af-rubber--${tone}`,
        size === "sm" && "af-rubber--sm",
        className,
      )}
    >
      {children}
      {code ? <code>{code}</code> : null}
    </span>
  );
}
