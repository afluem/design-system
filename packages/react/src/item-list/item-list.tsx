import type * as React from "react";
import { cx } from "../internal/cx.ts";

export interface Item {
  id: string;
  /** Who or what the item is from: an `Avatar`, an icon. */
  lead?: React.ReactNode;
  title: React.ReactNode;
  detail?: React.ReactNode;
  /** One action, or one fact such as a time. */
  end?: React.ReactNode;
}

export interface ItemListProps extends Omit<React.ComponentProps<"ul">, "children"> {
  items: Item[];
}

/** A short list inside a card: who, what, and one thing to do or know about each. */
export function ItemList({ items, className, ...rest }: ItemListProps) {
  return (
    <ul {...rest} className={cx("af-attention", className)}>
      {items.map((item) => (
        <li key={item.id}>
          <span>{item.lead}</span>
          <div>
            {item.title}
            {item.detail ? <p>{item.detail}</p> : null}
          </div>
          {item.end}
        </li>
      ))}
    </ul>
  );
}
