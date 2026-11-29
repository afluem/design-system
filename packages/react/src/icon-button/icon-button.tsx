import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface IconButtonProps extends Omit<React.ComponentProps<"button">, "aria-label"> {
  /** What the button does and to what: "More actions for ops@example.net". */
  label: string;
  /** The icon, 16px. */
  children: React.ReactNode;
}

/** A 24px button that is only an icon. Its name is required: the icon says nothing aloud. */
export function IconButton({ label, className, type, ...rest }: IconButtonProps) {
  return (
    <button
      {...rest}
      type={type ?? "button"}
      aria-label={label}
      className={cx("af-icon-button", className)}
    />
  );
}
