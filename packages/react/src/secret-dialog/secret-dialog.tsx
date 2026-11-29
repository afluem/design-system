import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type * as React from "react";
import { useEffect, useState } from "react";
import { Button } from "../button/button";
import { Body, Footer, Popup, Title } from "../dialog/dialog.parts";
import { Icon } from "../internal/icon";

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
  copyLabel?: string;
  /** Writes to the clipboard; defaults to `navigator.clipboard.writeText`. */
  writeText?: (value: string) => Promise<void>;
}

const BLOCKED = new Set(["escape-key", "outside-press", "focus-out"]);

/** A value shown once: it does not close on Escape or the backdrop, and Done asks once when nothing was copied. */
export function SecretDialog({
  open,
  onOpenChange,
  title,
  secret,
  children,
  copyLabel = "Copy key",
  writeText,
}: SecretDialogProps) {
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [justCopied, setJustCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      setConfirming(false);
    }
  }, [open]);

  useEffect(() => {
    if (!justCopied) return;
    const timer = setTimeout(() => setJustCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [justCopied]);

  const copy = async () => {
    const write = writeText ?? ((value: string) => navigator.clipboard.writeText(value));
    await write(secret);
    setCopied(true);
    setJustCopied(true);
    setConfirming(false);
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
      <Popup width={480}>
        <Body>
          <Title>{title}</Title>
          <div className="af-secret">
            <code>{secret}</code>
          </div>
          {children}
          <p style={{ margin: 0 }}>This is the only time the key is shown.</p>
          <span className="af-sr" aria-live="polite">
            {justCopied ? "Key copied" : ""}
          </span>
        </Body>
        <Footer>
          {confirming ? (
            <>
              <span style={{ marginRight: "auto", alignSelf: "center" }}>
                Close without copying? You will not see this key again.
              </span>
              <Button onClick={() => setConfirming(false)}>Go back</Button>
              <Button variant="danger" onClick={() => onOpenChange(false)}>
                Close anyway
              </Button>
            </>
          ) : (
            <>
              <Button onClick={done}>Done</Button>
              <Button variant="primary" onClick={copy}>
                <Icon name={justCopied ? "check" : "copy"} />
                {justCopied ? "Copied" : copyLabel}
              </Button>
            </>
          )}
        </Footer>
      </Popup>
    </BaseDialog.Root>
  );
}
