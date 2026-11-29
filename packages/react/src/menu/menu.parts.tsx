"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cx } from "../internal/cx.ts";

export const Root = BaseMenu.Root;
export const Trigger = BaseMenu.Trigger;
export const Group = BaseMenu.Group;

export interface PopupProps extends BaseMenu.Popup.Props {
  /** Which edge of the trigger the menu lines up with; a row's menu ends at its button. */
  align?: BaseMenu.Positioner.Props["align"];
  sideOffset?: number;
}

/** The portal, the positioner and the popup, styled as `af-menu`. */
export function Popup({ className, align = "end", sideOffset = 4, ...rest }: PopupProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner align={align} sideOffset={sideOffset} className="af-menu-positioner">
        <BaseMenu.Popup
          {...rest}
          className={(state) =>
            cx("af-menu", typeof className === "function" ? className(state) : className)
          }
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export interface ItemProps extends BaseMenu.Item.Props {
  /** The one action of the menu that cannot be undone. It goes last, under a separator. */
  variant?: "danger";
}

export function Item({ className, variant, ...rest }: ItemProps) {
  return (
    <BaseMenu.Item
      {...rest}
      className={(state) =>
        cx(
          "af-menu-item",
          variant === "danger" && "af-menu-item--danger",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

export function Separator(props: Omit<BaseMenu.Separator.Props, "render">) {
  return <BaseMenu.Separator {...props} render={<hr />} />;
}

export function GroupLabel(props: Omit<BaseMenu.GroupLabel.Props, "render">) {
  return <BaseMenu.GroupLabel {...props} render={<small />} />;
}
