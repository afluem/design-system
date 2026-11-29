import type * as React from "react";
import { useId } from "react";
import { cx } from "../internal/cx.ts";

export interface EmailPreviewProps extends React.ComponentProps<"div"> {
  /** The line above the devices: which ones to show, and whose data fills the email. */
  toolbar?: React.ReactNode;
}

/** One email as its readers will see it: a device per frame, side by side. */
export function EmailPreview({ toolbar, className, children, ...rest }: EmailPreviewProps) {
  return (
    <div {...rest} className={cx("af-preview", className)}>
      {toolbar ? <div className="af-panel-row">{toolbar}</div> : null}
      <div className="af-devices">{children}</div>
    </div>
  );
}

export interface DeviceProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** What this frame shows: "Desktop, 600 px", "Mobile, dark mode". */
  label: string;
  /** The width the email is rendered at, in px. */
  width: number;
  phone?: boolean;
  /** The email's own ground and text colors. They are the email's, not the console's. */
  surface: string;
  ink: string;
  /** The email, in its own markup and styles. */
  children: React.ReactNode;
}

/** One client's view of the email, at a real width, in the email's own colors. */
export function Device({
  label,
  width,
  phone = false,
  surface,
  ink,
  className,
  children,
  ...rest
}: DeviceProps) {
  const captionId = useId();
  return (
    <figure {...rest} className={cx("af-device", className)} aria-labelledby={captionId}>
      <div
        className={cx("af-device-frame", phone && "af-device-frame--phone")}
        style={{ width, background: surface, color: ink }}
      >
        {children}
      </div>
      <figcaption id={captionId}>{label}</figcaption>
    </figure>
  );
}
