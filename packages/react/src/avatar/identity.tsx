import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Avatar } from "./avatar.tsx";

export interface IdentityProps extends Omit<React.ComponentProps<"span">, "children"> {
  name: string;
  /** The line under the name, in mono: an address, a handle. */
  detail?: React.ReactNode;
}

/** A person in a list: the avatar, the name, and one fact that tells two people apart. */
export function Identity({ name, detail, className, ...rest }: IdentityProps) {
  return (
    <span {...rest} className={cx("af-identity", className)}>
      <span aria-hidden="true">
        <Avatar kind="person" name={name} />
      </span>
      <span>
        <b>{name}</b>
        {detail ? <span className="af-mono">{detail}</span> : null}
      </span>
    </span>
  );
}
