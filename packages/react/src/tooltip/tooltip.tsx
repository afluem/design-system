"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type * as React from "react";
import { useId } from "react";

export interface TooltipProps {
  /** What the control does, or why it cannot be used now. A sentence, not a title. */
  content: React.ReactNode;
  /** The control: a `Button`, an `IconButton`, a link. */
  children: React.ReactElement<Record<string, unknown>>;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  /**
   * Reads the content as the control's description, without hover or focus. Use it when the
   * content is a reason, such as why a button is disabled; leave it off when it repeats the name.
   */
  describe?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * A sentence beside a control, on hover and on keyboard focus. A disabled control that carries
 * a reason stays focusable (`focusableWhenDisabled` on `Button`), or nobody on a keyboard reads it.
 */
export function Tooltip({
  content,
  children,
  side = "top",
  align = "center",
  describe = false,
  open,
  defaultOpen,
  onOpenChange,
}: TooltipProps) {
  const id = useId();
  return (
    <BaseTooltip.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <BaseTooltip.Trigger
        render={children}
        delay={400}
        aria-describedby={describe ? id : undefined}
      />
      {describe ? (
        <span id={id} className="af-sr">
          {content}
        </span>
      ) : null}
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          side={side}
          align={align}
          sideOffset={8}
          className="af-tooltip-positioner"
        >
          <BaseTooltip.Popup className="af-tooltip-popup" aria-hidden={describe || undefined}>
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
