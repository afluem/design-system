"use client";

import { useEffect, useState } from "react";
import { IconButton } from "../icon-button/icon-button.tsx";
import { Icon } from "../internal/icon.tsx";

export interface CopyButtonProps {
  /** What gets copied. */
  value: string;
  /** Names the value: "Copy SPF value". */
  label: string;
  /** Writes to the clipboard; defaults to `navigator.clipboard.writeText`. */
  writeText?: (value: string) => Promise<void>;
  className?: string;
}

/** Copies one value and confirms it in place for two seconds. A refusal is said aloud too. */
export function CopyButton({ value, label, writeText, className }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);
  const copy = async () => {
    try {
      await (writeText ?? ((text: string) => navigator.clipboard.writeText(text)))(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  };
  return (
    <>
      <IconButton label={label} className={className} onClick={copy}>
        <Icon name={state === "copied" ? "check" : state === "failed" ? "x" : "copy"} />
      </IconButton>
      <span className="af-sr" role="status">
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : ""}
      </span>
    </>
  );
}
