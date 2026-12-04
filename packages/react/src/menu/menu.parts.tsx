"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import type * as React from "react";
import { cx, resolveClassName } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export const Root = BaseMenu.Root;
export const Trigger = BaseMenu.Trigger;
export const Group = BaseMenu.Group;
export const RadioGroup = BaseMenu.RadioGroup;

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
          className={(state) => cx("af-menu", resolveClassName(className, state))}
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
          resolveClassName(className, state),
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

export type RadioItemProps = BaseMenu.RadioItem.Props;

/** One choice of a `RadioGroup`: the checked one is set in 600 with a check at its end. Choosing it closes the menu, as a select does; `closeOnClick={false}` keeps it open. */
export function RadioItem({ className, children, closeOnClick = true, ...rest }: RadioItemProps) {
  return (
    <BaseMenu.RadioItem
      {...rest}
      closeOnClick={closeOnClick}
      className={(state) => cx("af-menu-item", resolveClassName(className, state))}
    >
      {children}
      <BaseMenu.RadioItemIndicator className="af-menu-item-check">
        <Icon name="check" size={16} />
      </BaseMenu.RadioItemIndicator>
    </BaseMenu.RadioItem>
  );
}

export interface ItemTextProps {
  /** What the item is: "Replies". */
  label: React.ReactNode;
  /** One line of what it holds or why it is off: "Provider, Code, Category". */
  description?: React.ReactNode;
}

/** The text of an item with a second, muted line under it. */
export function ItemText({ label, description }: ItemTextProps) {
  return (
    <span className="af-menu-item-text">
      {label}
      {description ? <small>{description}</small> : null}
    </span>
  );
}
