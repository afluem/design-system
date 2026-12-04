import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface DisclosureItem {
  id: string;
  /** What the item is: "SPF", "Return-Path". */
  title: React.ReactNode;
  /** One muted line under the title: what it does. */
  detail?: React.ReactNode;
  /** One fact at the end, before the chevron: a `Status`. */
  end?: React.ReactNode;
  /** Opens the item at first: one that needs action. */
  defaultOpen?: boolean;
  /** What opens under the item. */
  children: React.ReactNode;
}

export interface DisclosureListProps extends Omit<React.ComponentProps<"div">, "children"> {
  items: DisclosureItem[];
}

/** Items that each open to their details in place; the ones that need action open at first. */
export function DisclosureList({ items, className, ...rest }: DisclosureListProps) {
  return (
    <div {...rest} className={cx("af-disclosure-list", className)}>
      {items.map((item) => (
        <details key={item.id} className="af-disclosure" open={item.defaultOpen}>
          <summary>
            <span className="af-disclosure-text">
              <b>{item.title}</b>
              {item.detail ? <span>{item.detail}</span> : null}
            </span>
            {item.end ? <span className="af-disclosure-end">{item.end}</span> : <span />}
            <Icon name="chevronRight" size={18} />
          </summary>
          <div className="af-disclosure-body">{item.children}</div>
        </details>
      ))}
    </div>
  );
}
