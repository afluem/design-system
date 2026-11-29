"use client";

import { useSyncExternalStore } from "react";

export function isApple(): boolean {
  return (
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  );
}

const subscribe = () => () => {};

/**
 * True on Apple platforms, where the modifier is Cmd. The server renders Ctrl
 * and the client corrects it after hydration, so the markup always matches.
 */
export function useApple(): boolean {
  return useSyncExternalStore(subscribe, isApple, () => false);
}
