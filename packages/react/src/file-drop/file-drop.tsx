"use client";

import type * as React from "react";
import { useRef, useState } from "react";
import { Button } from "../button/button.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

export interface FileDropProps {
  /** Says what to drop: "Drop a CSV file here, or choose one". */
  label: string;
  /** The file taken, once there is one: its name and one line about it. */
  file?: { name: string; detail?: React.ReactNode };
  /** Called with the files dropped or chosen. */
  onFiles: (files: File[]) => void;
  onRemove?: () => void;
  /** As the `accept` of a file input: ".csv,text/csv". */
  accept?: string;
  className?: string;
}

/** Takes one file by drop or by the file picker, then shows it with Replace and Remove. */
export function FileDrop({ label, file, onFiles, onRemove, accept, className }: FileDropProps) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const picker = (
    <input
      ref={input}
      type="file"
      className="af-sr"
      accept={accept}
      aria-label={label}
      tabIndex={file ? -1 : undefined}
      onChange={(event) => {
        const files = [...(event.target.files ?? [])];
        if (files.length > 0) onFiles(files);
        event.target.value = "";
      }}
    />
  );
  if (file) {
    return (
      <div className={cx("af-filedrop", "af-filedrop--filled", className)}>
        <span className="af-file-icon" aria-hidden="true">
          <Icon name="file" />
        </span>
        <div>
          <b>{file.name}</b>
          {file.detail ? <small>{file.detail}</small> : null}
        </div>
        {picker}
        <Button variant="ghost" size="sm" onClick={() => input.current?.click()}>
          Replace
        </Button>
        {onRemove ? (
          <Button variant="ghost" size="sm" onClick={onRemove}>
            Remove
          </Button>
        ) : null}
      </div>
    );
  }
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the drop target; the file input inside it is the keyboard path
    <div
      className={cx("af-filedrop", className)}
      data-over={over ? "" : undefined}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        const files = [...event.dataTransfer.files];
        if (files.length > 0) onFiles(files);
      }}
    >
      {picker}
      <span>{label}</span>
      <Button size="sm" onClick={() => input.current?.click()}>
        Choose a file
      </Button>
    </div>
  );
}
