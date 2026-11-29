export type ParsedStep = { key: string; mod: boolean };

/**
 * Parses a shortcut: steps separated by spaces form a sequence ("g h"),
 * "mod+k" is a chord with Cmd on Apple platforms and Ctrl elsewhere.
 */
export function parseKeys(keys: string): ParsedStep[] {
  return keys
    .trim()
    .split(/\s+/)
    .map((step) => {
      const parts = step.toLowerCase().split("+");
      const key = parts[parts.length - 1] ?? "";
      return { key, mod: parts.includes("mod") };
    });
}

const NAMES: Record<string, string> = { escape: "Esc", enter: "Enter" };

/** Keycap labels for `Kbd`: ["G", "H"], or ["Cmd K"] for a chord. */
export function keyLabels(keys: string, apple: boolean): string[] {
  return parseKeys(keys).map((step) => {
    const key = step.key.length === 1 ? step.key.toUpperCase() : (NAMES[step.key] ?? step.key);
    return step.mod ? `${apple ? "Cmd" : "Ctrl"} ${key}` : key;
  });
}

const EDITABLE_ROLES = new Set(["textbox", "searchbox", "combobox", "spinbutton"]);

export function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === "TEXTAREA" || tag === "SELECT") return true;
  if (tag === "INPUT") {
    const type = (target as HTMLInputElement).type;
    return !["checkbox", "radio", "button", "submit", "reset", "range", "color", "file"].includes(
      type,
    );
  }
  const role = target.getAttribute("role");
  return role !== null && EDITABLE_ROLES.has(role);
}

const MODAL = ':is([role="dialog"], [role="alertdialog"]):not([aria-modal="false"])';

/**
 * A dialog, an alert dialog or a menu is open anywhere on the page. Toasts do not count:
 * Base UI marks them `aria-modal="false"`.
 */
export function layerOpen(doc: Document): boolean {
  return doc.querySelector(`${MODAL}, [role="menu"]`) !== null;
}

/** A dialog other than the command menu is open. */
export function otherDialogOpen(doc: Document): boolean {
  return doc.querySelector(`${MODAL}:not([data-af-command])`) !== null;
}
