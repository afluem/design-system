"use client";

import { Fragment } from "react";
import { useApple } from "../internal/platform.ts";
import { keyLabels } from "../shortcuts/keys.ts";

export type KbdProps =
  | {
      /** A shortcut in the form of `useShortcut`: "g h", "c" or "mod+k" (Cmd or Ctrl by platform). */
      shortcut: string;
      keys?: undefined;
    }
  | {
      /** Literal keycaps: one key, or several joined by "then". */
      keys: string | string[];
      shortcut?: undefined;
    };

/**
 * Keycaps for a shortcut. Hidden from assistive technology: say the keys in text
 * where they must be read, as the shortcuts dialog does.
 */
export function Kbd(props: KbdProps) {
  const apple = useApple();
  const list =
    props.shortcut !== undefined
      ? keyLabels(props.shortcut, apple)
      : Array.isArray(props.keys)
        ? props.keys
        : [props.keys];
  return (
    <span className="af-kbd-group" aria-hidden="true">
      {list.map((key, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: a fixed key sequence; the position is its identity
        <Fragment key={`${key}-${index}`}>
          {index > 0 ? <span className="af-kbd-then">then</span> : null}
          <kbd className="af-kbd">{key.length === 1 ? key.toUpperCase() : key}</kbd>
        </Fragment>
      ))}
    </span>
  );
}
