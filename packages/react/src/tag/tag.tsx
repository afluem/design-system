import type * as React from "react";
import { cx } from "../internal/cx.ts";

/** A mono label for a machine name: a file, a key, a branch of a journey. */
export function Tag({ className, ...rest }: React.ComponentProps<"span">) {
  return <span {...rest} className={cx("af-tag", className)} />;
}
