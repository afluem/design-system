import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface ToolbarProps extends React.ComponentProps<"div"> {
  /** Sits at the far end of the line: a range, a view toggle. */
  end?: React.ReactNode;
}

/** The line above a list: its search, its filter chips, and one control at the end. */
export function Toolbar({ end, className, children, ...rest }: ToolbarProps) {
  return (
    <div {...rest} className={cx("af-toolbar", className)}>
      {children}
      {end ? <div className="af-toolbar-end">{end}</div> : null}
    </div>
  );
}
