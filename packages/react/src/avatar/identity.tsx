import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Avatar } from "./avatar.tsx";

export interface IdentityProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** A person's name, or an agent connection's: "Claude Code, Ana Souza". */
  name: string;
  /** The line under the name, in muted sans: an email address, a role, who connected an agent. */
  detail?: React.ReactNode;
  /** "agent" draws the square avatar of an agent connection; a person is a circle. */
  kind?: "person" | "agent";
}

/** A person or an agent connection in a list: the avatar, the name, and one fact that tells two apart. */
export function Identity({ name, detail, kind = "person", className, ...rest }: IdentityProps) {
  return (
    <span {...rest} className={cx("af-identity", className)}>
      <span aria-hidden="true">
        {kind === "agent" ? (
          <Avatar kind="agent" name={name} />
        ) : (
          <Avatar kind="person" name={name} />
        )}
      </span>
      <span>
        <b>{name}</b>
        {detail ? <span>{detail}</span> : null}
      </span>
    </span>
  );
}
