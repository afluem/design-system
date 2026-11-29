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

export function isApple(): boolean {
  return (
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  );
}

/** The value for `aria-keyshortcuts`: "g h", or "Meta+K" and "Control+K" for a chord. */
export function ariaKeyShortcuts(keys: string): string {
  return parseKeys(keys)
    .map((step) =>
      step.mod ? `${isApple() ? "Meta" : "Control"}+${step.key.toUpperCase()}` : step.key,
    )
    .join(" ");
}

/** Keycap labels for `Kbd`: ["G", "H"], or ["Cmd K"] for a chord. */
export function keyLabels(keys: string): string[] {
  return parseKeys(keys).map((step) => {
    const key = step.key.length === 1 ? step.key.toUpperCase() : step.key;
    return step.mod ? `${isApple() ? "Cmd" : "Ctrl"} ${key}` : key;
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

/** A modal dialog, an alert dialog or a menu is open anywhere on the page. */
export function layerOpen(doc: Document): boolean {
  return (
    doc.querySelector('[role="dialog"][aria-modal="true"], [role="alertdialog"], [role="menu"]') !==
    null
  );
}
