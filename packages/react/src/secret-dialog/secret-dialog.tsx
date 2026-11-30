"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../button/button.tsx";
import { Body, Footer, Popup, Title } from "../dialog/dialog.parts.tsx";
import { Icon } from "../internal/icon.tsx";

export interface SecretDialogProps {
  open: boolean;
  /** Called with `false` only from Done, never from Escape or a click outside. */
  onOpenChange: (open: boolean) => void;
  /** Names what was created, for example "API key prod-billing created". */
  title: React.ReactNode;
  /** The value, shown once. */
  secret: string;
  /** Facts about the value, such as its access and expiry. */
  children?: React.ReactNode;
  /** What the value is, one word: "key", "password". It names the copy button and the warning. */
  noun?: string;
  /** The copy button; "Copy" and the noun by default. */
  copyLabel?: string;
  /** Writes to the clipboard; defaults to `navigator.clipboard.writeText`. */
  writeText?: (value: string) => Promise<void>;
}

const BLOCKED = new Set(["escape-key", "outside-press", "focus-out"]);

type Copy = "idle" | "copied" | "failed";

/** A value shown once: it does not close on Escape or the backdrop, and Done asks once when nothing was copied. */
export function SecretDialog({
  open,
  onOpenChange,
  title,
  secret,
  children,
  noun = "key",
  copyLabel = `Copy ${noun}`,
  writeText,
}: SecretDialogProps) {
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [copy, setCopy] = useState<Copy>("idle");
  const code = useRef<HTMLElement>(null);
  const goBack = useRef<HTMLButtonElement>(null);
  const copyButton = useRef<HTMLButtonElement>(null);
  const shown = open ? secret : null;

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new secret or a reopened dialog starts over
  useEffect(() => {
    setCopied(false);
    setConfirming(false);
    setCopy("idle");
  }, [shown]);

  useEffect(() => {
    if (copy !== "copied") return;
    const timer = setTimeout(() => setCopy("idle"), 2000);
    return () => clearTimeout(timer);
  }, [copy]);

  useEffect(() => {
    if (confirming) goBack.current?.focus();
  }, [confirming]);

  const onCopy = async () => {
    try {
      const write = writeText ?? ((value: string) => navigator.clipboard.writeText(value));
      await write(secret);
      setCopied(true);
      setCopy("copied");
      setConfirming(false);
    } catch {
      setCopy("failed");
      if (code.current) window.getSelection()?.selectAllChildren(code.current);
    }
  };

  const done = () => {
    if (copied) onOpenChange(false);
    else setConfirming(true);
  };

  return (
    <BaseDialog.Root
      open={open}
      disablePointerDismissal
      onOpenChange={(next, details) => {
        if (!next && BLOCKED.has(details.reason)) {
          details.cancel();
          return;
        }
        onOpenChange(next);
      }}
    >
      <Popup wide initialFocus={copyButton}>
        <Body>
          <Title>{title}</Title>
          <div className="af-secret">
            <code ref={code}>{secret}</code>
          </div>
          {children}
          <p>This is the only time the key is shown.</p>
          <p className="af-fail" role="alert">
            {copy === "failed"
              ? "Copy failed. The key is selected: copy it with your keyboard."
              : ""}
          </p>
          <span className="af-sr" aria-live="polite">
            {copy === "copied" ? "Key copied" : ""}
          </span>
        </Body>
        <Footer>
          {confirming ? (
            <>
              <span className="af-dialog-foot-note" role="alert">
                Close without copying? You will not see this {noun} again.
              </span>
              <Button ref={goBack} onClick={() => setConfirming(false)}>
                Go back
              </Button>
              <Button variant="danger" onClick={() => onOpenChange(false)}>
                Close anyway
              </Button>
            </>
          ) : (
            <>
              <Button onClick={done}>Done</Button>
              <Button ref={copyButton} variant="primary" onClick={onCopy}>
                <Icon name={copy === "copied" ? "check" : "copy"} />
                {copy === "copied" ? "Copied" : copyLabel}
              </Button>
            </>
          )}
        </Footer>
      </Popup>
    </BaseDialog.Root>
  );
}
