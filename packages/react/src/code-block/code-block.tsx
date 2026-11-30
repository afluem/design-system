import type * as React from "react";
import { CopyButton } from "../copy-button/copy-button.tsx";
import { cx } from "../internal/cx.ts";

export interface CodeBlockProps extends Omit<React.ComponentProps<"figure">, "children" | "title"> {
  /** The text as a machine sent or reads it: a request, a response, a config file. */
  code: string;
  /** The caption line above the code: a file name, "POST /afluem", "503 Service Unavailable". */
  title: string;
  /** Adds a copy button to the caption line; it copies `code` as it is. */
  copy?: boolean;
}

/** A block of machine text on the tray, with its name above it and a way to copy it. */
export function CodeBlock({ code, title, copy = true, className, ...rest }: CodeBlockProps) {
  return (
    <figure aria-label={title} {...rest} className={cx("af-code", className)}>
      <figcaption className="af-code-head">
        <span className="af-mono">{title}</span>
        {copy ? <CopyButton value={code} label={`Copy ${title}`} /> : null}
      </figcaption>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a long line scrolls sideways; the keyboard must reach it */}
      <pre tabIndex={0}>{code}</pre>
    </figure>
  );
}
