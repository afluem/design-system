import type * as React from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface AttentionItem {
  id: string;
  /** "fail" stops mail now; "warn" will, or costs deliverability. */
  tone: "fail" | "warn";
  /** Replaces the icon of the tone, for example a clock for something pending. */
  icon?: React.ReactNode;
  /** The fact, with the object named: "203.0.113.25 has no matching PTR". */
  title: React.ReactNode;
  /** The consequence, in one or two sentences. */
  detail: React.ReactNode;
  /** One action that starts the fix. */
  action?: React.ReactNode;
}

export interface AttentionProps extends Omit<React.ComponentProps<"ul">, "children"> {
  /** Most urgent first. */
  items: AttentionItem[];
}

/** What needs an operator: the fact, its consequence and one action, worst first. */
export function Attention({ items, className, ...rest }: AttentionProps) {
  return (
    <ul {...rest} className={cx("af-item-list", className)}>
      {items.map((item) => (
        <li key={item.id}>
          <span className={`af-${item.tone}`}>
            {item.icon ?? <Icon name={item.tone} />}
            <span className="af-sr">{item.tone === "fail" ? "Failing: " : "Warning: "}</span>
          </span>
          <div>
            {item.title}
            <p>{item.detail}</p>
          </div>
          {item.action}
        </li>
      ))}
    </ul>
  );
}
