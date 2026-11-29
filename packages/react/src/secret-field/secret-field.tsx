"use client";

import { useState } from "react";
import { CopyButton } from "../copy-button/copy-button.tsx";
import { IconButton } from "../icon-button/icon-button.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface SecretFieldProps {
  /** Names the secret in the buttons: "signing secret". */
  label: string;
  /** What is shown while hidden: the prefix, dots and the last characters. */
  preview: string;
  /** Returns the secret. It is asked for on reveal or copy, never before. */
  reveal: () => Promise<string> | string;
  writeText?: (value: string) => Promise<void>;
  className?: string;
}

/**
 * A stored secret that can be seen again, such as a webhook signing secret.
 * It stays masked until asked for; for a value shown once, use `SecretDialog`.
 */
export function SecretField({ label, preview, reveal, writeText, className }: SecretFieldProps) {
  const [value, setValue] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const load = async () => {
    if (value !== null) return value;
    const next = await reveal();
    setValue(next);
    return next;
  };
  return (
    <div className={cx("af-secret", className)}>
      <code>{shown && value !== null ? value : preview}</code>
      <IconButton
        label={`${shown ? "Hide" : "Reveal"} ${label}`}
        aria-pressed={shown}
        onClick={async () => {
          if (!shown) await load();
          setShown(!shown);
        }}
      >
        <Icon name={shown ? "eyeOff" : "eye"} />
      </IconButton>
      <CopyButton
        value=""
        label={`Copy ${label}`}
        writeText={async () => {
          const secret = await load();
          await (writeText ?? ((text: string) => navigator.clipboard.writeText(text)))(secret);
        }}
      />
    </div>
  );
}
