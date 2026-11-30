import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface InTransitProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** What is on its way, said once to assistive technology: "Sending to ops@example.org". */
  label: React.ReactNode;
  /** Where it is now, shown under the label and not announced: "EHLO mail.example.com". */
  stage?: React.ReactNode;
}

/** Something on its way: the airmail band moving, what is being sent, and the stage it has reached. */
export function InTransit({ label, stage, className, ...rest }: InTransitProps) {
  return (
    <div {...rest} className={cx("af-transit", className)}>
      <div className="af-airmail af-airmail--moving" aria-hidden="true" />
      <p role="status">{label}</p>
      {stage ? (
        <span className="af-transit-stage" aria-hidden="true">
          {stage}
        </span>
      ) : null}
    </div>
  );
}
