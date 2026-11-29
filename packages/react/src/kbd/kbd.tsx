import { Fragment } from "react";

const IS_MAC =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** Names the platform modifier: Cmd on Apple platforms, Ctrl elsewhere. */
export function modKey(): "Cmd" | "Ctrl" {
  return IS_MAC ? "Cmd" : "Ctrl";
}

export interface KbdProps {
  /** One key, a chord ("Cmd K") or, with several entries, a sequence joined by "then". */
  keys: string | string[];
}

/** Keycaps for a shortcut. Hidden from assistive technology: name the shortcut with `aria-keyshortcuts` on the control. */
export function Kbd({ keys }: KbdProps) {
  const list = Array.isArray(keys) ? keys : [keys];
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
