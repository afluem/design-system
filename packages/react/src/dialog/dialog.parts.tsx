import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type * as React from "react";
import { cx } from "../internal/cx";

export const Root = BaseDialog.Root;
export const Trigger = BaseDialog.Trigger;
export const Close = BaseDialog.Close;

export interface PopupProps extends Omit<BaseDialog.Popup.Props, "className"> {
  className?: string;
  /** Width of the popup; dialogs stay one size from open to close. */
  width?: number;
}

/** The portal, the 80% backdrop and the popup, styled as `af-dialog` in an `af-layer`. */
export function Popup({ className, width, style, children, ...rest }: PopupProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="af-backdrop" />
      <BaseDialog.Popup
        {...rest}
        className={cx("af-dialog", "af-layer", className)}
        style={width ? { width, ...(style as React.CSSProperties) } : style}
      >
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

export function Body({ children }: { children: React.ReactNode }) {
  return <div className="af-dialog-body">{children}</div>;
}

export function Footer({ children }: { children: React.ReactNode }) {
  return <div className="af-dialog-foot">{children}</div>;
}

/** Named for the dialog's one action, verb first ("Remove domain"). */
export const Title = BaseDialog.Title;

export const Description = BaseDialog.Description;
