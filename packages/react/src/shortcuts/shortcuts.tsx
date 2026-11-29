"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type * as React from "react";
import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Body, Footer, Popup, Title } from "../dialog/dialog.parts.tsx";
import { isApple, useApple } from "../internal/platform.ts";
import { Kbd } from "../kbd/kbd.tsx";
import { isEditable, keyLabels, layerOpen, otherDialogOpen, parseKeys } from "./keys.ts";

export interface Shortcut {
  /** "g h" (a sequence), "c" (a single key) or "mod+k" (a chord). */
  keys: string;
  /** What it does, verb first: "Go to Home", "Ask the agent". */
  description: string;
  /** Group heading in the shortcuts dialog. */
  group?: string;
  /** Shown in the G hint; defaults to the description without "Go to ". */
  hint?: string;
  run: (event: KeyboardEvent) => void;
}

interface Registered extends Shortcut {
  id: number;
}

interface ShortcutsContextValue {
  /** Single-key shortcuts and sequences are on. Chords with Cmd or Ctrl stay on. */
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  openHelp: () => void;
  register: (shortcut: Shortcut) => () => void;
  shortcuts: Registered[];
}

const ShortcutsContext = createContext<ShortcutsContextValue | null>(null);

export const SHORTCUTS_COOKIE = "af-shortcuts";
const LEADER_TIMEOUT = 1500;
const HINT_DELAY = 400;

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  return document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${name}=`))
    ?.split("=")[1];
}

export interface ShortcutsProviderProps {
  children: React.ReactNode;
  /** Overrides the cookie, for tests and server rendering. */
  defaultEnabled?: boolean;
}

export function ShortcutsProvider({ children, defaultEnabled }: ShortcutsProviderProps) {
  const [enabled, setEnabledState] = useState(
    () => defaultEnabled ?? readCookie(SHORTCUTS_COOKIE) !== "off",
  );
  const [helpOpen, setHelpOpen] = useState(false);
  const [shortcuts, setShortcuts] = useState<Registered[]>([]);
  const [hintLeader, setHintLeader] = useState<string | null>(null);
  const list = useRef<Registered[]>([]);
  const nextId = useRef(0);
  const leader = useRef<string | null>(null);
  const timers = useRef<{
    reset?: ReturnType<typeof setTimeout>;
    hint?: ReturnType<typeof setTimeout>;
  }>({});
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const setEnabled = useCallback((next: boolean) => {
    setEnabledState(next);
    if (typeof document !== "undefined") {
      // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is missing in some browsers and in jsdom
      document.cookie = `${SHORTCUTS_COOKIE}=${next ? "on" : "off"}; path=/; max-age=31536000; samesite=lax`;
    }
  }, []);

  const register = useCallback((shortcut: Shortcut) => {
    nextId.current += 1;
    const entry = { ...shortcut, id: nextId.current };
    list.current = [...list.current, entry];
    setShortcuts(list.current);
    return () => {
      list.current = list.current.filter((item) => item.id !== entry.id);
      setShortcuts(list.current);
    };
  }, []);

  const clearLeader = useCallback(() => {
    leader.current = null;
    clearTimeout(timers.current.reset);
    clearTimeout(timers.current.hint);
    setHintLeader(null);
  }, []);

  const openHelp = useCallback(() => setHelpOpen(true), []);

  useEffect(() => {
    return register({
      keys: "?",
      description: "Keyboard shortcuts",
      group: "General",
      run: openHelp,
    });
  }, [register, openHelp]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.key || event.repeat || event.isComposing || event.keyCode === 229) return;
      if (event.defaultPrevented) return;
      const key = event.key.toLowerCase();
      const modifier = event.metaKey || event.ctrlKey;
      const items = list.current.map((item) => ({ item, steps: parseKeys(item.keys) })).reverse();

      if (modifier) {
        const platformModifier = isApple()
          ? event.metaKey && !event.ctrlKey
          : event.ctrlKey && !event.metaKey;
        if (!platformModifier || event.altKey || event.shiftKey) return;
        const chord = items.find(
          ({ steps }) => steps.length === 1 && steps[0]?.mod && steps[0].key === key,
        );
        if (chord && !otherDialogOpen(document)) {
          event.preventDefault();
          clearLeader();
          chord.item.run(event);
        }
        return;
      }

      if (!enabledRef.current || event.altKey) return;
      if (isEditable(event.target) || layerOpen(document)) {
        clearLeader();
        return;
      }
      if (event.shiftKey && /^[a-z]$/.test(key)) {
        clearLeader();
        return;
      }

      if (leader.current) {
        const match = items.find(
          ({ steps }) =>
            steps.length === 2 && steps[0]?.key === leader.current && steps[1]?.key === key,
        );
        clearLeader();
        if (match) {
          event.preventDefault();
          match.item.run(event);
        }
        return;
      }

      const isLeader = items.some(({ steps }) => steps.length === 2 && steps[0]?.key === key);
      if (isLeader) {
        event.preventDefault();
        leader.current = key;
        timers.current.reset = setTimeout(clearLeader, LEADER_TIMEOUT);
        timers.current.hint = setTimeout(() => setHintLeader(key), HINT_DELAY);
        return;
      }

      const single = items.find(
        ({ steps }) => steps.length === 1 && !steps[0]?.mod && steps[0]?.key === key,
      );
      if (single) {
        event.preventDefault();
        single.item.run(event);
      }
    };
    const cancel = () => clearLeader();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", cancel);
    window.addEventListener("blur", cancel);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("blur", cancel);
      clearLeader();
    };
  }, [clearLeader]);

  const value = useMemo(
    () => ({ enabled, setEnabled, openHelp, register, shortcuts }),
    [enabled, setEnabled, openHelp, register, shortcuts],
  );

  const hints = hintLeader
    ? shortcuts
        .map((item) => ({ item, steps: parseKeys(item.keys) }))
        .filter(({ steps }) => steps.length === 2 && steps[0]?.key === hintLeader)
    : [];

  return (
    <ShortcutsContext.Provider value={value}>
      {children}
      <div className="af-hint-layer" role="status" aria-live="polite">
        {hints.length > 0 ? (
          <div className="af-shortcut-hint">
            <b>Go to</b>
            {hints.map(({ item, steps }) => (
              <span key={item.id}>
                <kbd className="af-kbd">{(steps[1]?.key ?? "").toUpperCase()}</kbd>
                {item.hint ?? item.description.replace(/^Go to /, "")}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <ShortcutsDialog open={helpOpen} onOpenChange={setHelpOpen} />
    </ShortcutsContext.Provider>
  );
}

export function useShortcuts(): ShortcutsContextValue {
  const value = useContext(ShortcutsContext);
  if (!value) throw new Error("useShortcuts needs a ShortcutsProvider above it.");
  return value;
}

/**
 * Registers a shortcut while the component is mounted; `run` always sees the latest render.
 * Without a ShortcutsProvider above it, it does nothing, so components work on their own.
 */
export function useShortcut(shortcut: Shortcut | null) {
  const register = useContext(ShortcutsContext)?.register;
  const run = useRef(shortcut?.run);
  run.current = shortcut?.run;
  const keys = shortcut?.keys;
  const description = shortcut?.description;
  const group = shortcut?.group;
  const hint = shortcut?.hint;
  useEffect(() => {
    if (!register || !keys || !description) return;
    return register({ keys, description, group, hint, run: (event) => run.current?.(event) });
  }, [register, keys, description, group, hint]);
}

function ShortcutsDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { shortcuts, enabled, setEnabled } = useShortcuts();
  const apple = useApple();
  const groups = new Map<string, Registered[]>();
  for (const item of shortcuts) {
    const group = item.group ?? "General";
    groups.set(group, [...(groups.get(group) ?? []), item]);
  }
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <Popup wide>
        <Body>
          <Title>Keyboard shortcuts</Title>
          {[...groups.entries()].map(([group, items]) => (
            <Fragment key={group}>
              <h4 className="af-shortcut-group">{group}</h4>
              <dl className="af-shortcut-list">
                {items.map((item) => (
                  <Fragment key={item.id}>
                    <dt>{item.description}</dt>
                    <dd>
                      <span className="af-sr">{keyLabels(item.keys, apple).join(" then ")}</span>
                      <Kbd shortcut={item.keys} />
                    </dd>
                  </Fragment>
                ))}
              </dl>
            </Fragment>
          ))}
        </Body>
        <Footer>
          <label className="af-switch af-switch--row">
            <span>Keyboard shortcuts</span>
            <span className="af-muted af-switch-state">{enabled ? "On" : "Off"}</span>
            <input
              type="checkbox"
              checked={enabled}
              onChange={(event) => setEnabled(event.target.checked)}
            />
          </label>
        </Footer>
      </Popup>
    </BaseDialog.Root>
  );
}
