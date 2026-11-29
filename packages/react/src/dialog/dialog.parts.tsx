"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type * as React from "react";
import { cx } from "../internal/cx.ts";

export const Root = BaseDialog.Root;
export const Trigger = BaseDialog.Trigger;
export const Close = BaseDialog.Close;
export const Portal = BaseDialog.Portal;
export const Description = BaseDialog.Description;

/** Named for the dialog's one action, verb first ("Remove domain"). */
export const Title = BaseDialog.Title;

/** The 80% backdrop. `Popup` already renders one; use it when composing `Portal` yourself. */
export function Backdrop({ className, ...rest }: BaseDialog.Backdrop.Props) {
  return (
    <BaseDialog.Backdrop
      {...rest}
      className={(state) =>
        cx("af-backdrop", typeof className === "function" ? className(state) : className)
      }
    />
  );
}

export interface PopupProps extends BaseDialog.Popup.Props {
  /** 520px instead of 440px, for lists and long values. */
  wide?: boolean;
}

/** The portal, the backdrop and the popup, styled as `af-dialog` in an `af-layer`. */
export function Popup({ className, wide = false, children, ...rest }: PopupProps) {
  return (
    <BaseDialog.Portal>
      <Backdrop />
      <BaseDialog.Popup
        {...rest}
        className={(state) =>
          cx(
            "af-dialog",
            "af-layer",
            wide && "af-dialog--wide",
            typeof className === "function" ? className(state) : className,
          )
        }
      >
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

export function Body({ className, ...rest }: React.ComponentProps<"div">) {
  return <div {...rest} className={cx("af-dialog-body", className)} />;
}

export function Footer({ className, ...rest }: React.ComponentProps<"div">) {
  return <div {...rest} className={cx("af-dialog-foot", className)} />;
}
