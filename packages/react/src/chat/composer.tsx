"use client";

import type * as React from "react";
import { useId } from "react";
import { Button } from "../button/button.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface ComposerProps {
  /** Names the field for assistive technology: "Message the agent". */
  label: string;
  placeholder?: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Called with the trimmed text on Enter or the send button. Shift+Enter is a new line. */
  onSend: (text: string) => void;
  /** The start of the bar: an attach button, tags of what is attached. */
  tools?: React.ReactNode;
  /** One line with no bar, for a side panel. Enter still sends. */
  compact?: boolean;
  className?: string;
}

/** Where a person writes to the agent. */
export function Composer({
  label,
  placeholder,
  value,
  onValueChange,
  onSend,
  tools,
  compact = false,
  className,
}: ComposerProps) {
  const id = useId();
  const text = value.trim();
  const send = () => {
    if (text) onSend(text);
  };
  return (
    <div className={cx("af-composer", compact && "af-composer--compact", className)}>
      <label className="af-sr" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          send();
        }}
      />
      {compact ? null : (
        <div className="af-composer-bar">
          {tools}
          <Button variant="primary" iconOnly aria-label="Send" disabled={!text} onClick={send}>
            <Icon name="arrowUp" />
          </Button>
        </div>
      )}
    </div>
  );
}
