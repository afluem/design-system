import type * as React from "react";
import { Fragment } from "react";
import { CopyValue } from "../copy-value/copy-value.tsx";
import { cx } from "../internal/cx.ts";

export interface KeyValueItem {
  label: string;
  value: React.ReactNode;
  /** Sets the value in mono: ids, hosts, addresses, dates, counts. */
  mono?: boolean;
  /** Copies the value on click: true copies it as shown (a string), a string copies that instead. */
  copy?: boolean | string;
}

export interface KeyValueProps extends Omit<React.ComponentProps<"dl">, "children"> {
  items: KeyValueItem[];
  /** A 90px label column instead of 64px, for labels of two words. */
  wide?: boolean;
}

/** The facts of one record: a label and its value per line. */
export function KeyValue({ items, wide = false, className, ...rest }: KeyValueProps) {
  return (
    <dl {...rest} className={cx("af-kv", wide && "af-kv--wide", className)}>
      {items.map((item) => (
        <Fragment key={item.label}>
          <dt>{item.label}</dt>
          <dd className={item.mono ? "af-mono" : undefined}>
            {item.copy ? (
              <CopyValue
                mono={item.mono}
                value={typeof item.copy === "string" ? item.copy : undefined}
              >
                {item.value}
              </CopyValue>
            ) : (
              item.value
            )}
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}
