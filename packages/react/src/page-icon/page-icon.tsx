import type * as React from "react";
import { useId } from "react";
import { cx } from "../internal/cx.ts";
import { BOX, DRAWINGS, type Drawing, MASK } from "./drawings.ts";

export type PageIconName = keyof typeof DRAWINGS;

export interface PageIconProps extends Omit<React.ComponentProps<"svg">, "children" | "name"> {
  /** The drawing, named for what it shows: `house`, `envelope`, `at` (`design.md`, Iconography). */
  name: PageIconName;
  /** The side in px: 16 in the console, 20 on a home page. */
  size?: number;
  /** Names the icon when no text beside it does; without it the icon is decoration. */
  label?: string;
}

/** The icon of a page, drawn in one brush stroke; in a nav link or a menu item the brush draws it again on hover. */
export function PageIcon({ name, size = 16, label, className, ...rest }: PageIconProps) {
  const mask = useId();
  const drawing: Drawing = DRAWINGS[name];
  return (
    <svg
      {...rest}
      className={cx("af-page-icon", className)}
      viewBox={BOX}
      width={size}
      height={size}
      fill="currentColor"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <path className="af-page-icon-trace" d={drawing.trace} pathLength={1} strokeWidth={MASK} />
      </mask>
      <path d={drawing.d} mask={`url(#${mask})`} />
      {drawing.dot ? (
        <circle
          className="af-page-icon-dot"
          cx={drawing.dot[0]}
          cy={drawing.dot[1]}
          r={drawing.dot[2]}
        />
      ) : null}
    </svg>
  );
}

/** Every drawing of the set, in the order of `design.md`. */
export const pageIconNames = Object.keys(DRAWINGS) as PageIconName[];
