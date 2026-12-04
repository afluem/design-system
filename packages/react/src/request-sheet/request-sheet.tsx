"use client";

import type * as React from "react";
import { Button } from "../button/button.tsx";
import { CodeBlock } from "../code-block/code-block.tsx";
import * as Dialog from "../dialog/dialog.parts.tsx";

export interface ApiRequest {
  method: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  /** The path with the query the view applies now: "/v1/messages?window=24h&status=deferred". */
  path: string;
}

export interface RequestSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** What the view reads, then what its actions write. */
  requests: ApiRequest[];
  /** The instance the requests go to: "https://mail.example.com". */
  origin: string;
  /** The variable that holds the API key in the reader's shell. */
  keyVariable?: string;
  /** One line under the title; defaults to what the sheet is. */
  description?: React.ReactNode;
}

/** The request as a `curl` the reader can paste, with the key left in a variable. */
export const curlOf = (r: ApiRequest, origin: string, keyVariable = "AFLUEM_API_KEY") =>
  `curl ${r.method === "GET" ? "" : `-X ${r.method} `}${origin}${r.path} \\\n  -H "Authorization: Bearer $${keyVariable}"`;

/**
 * The API requests behind the view on screen, filters applied: the console shows its work, so
 * what a person sees once they can script. Open it from a code button in the page header or on `.`.
 */
export function RequestSheet({
  open,
  onOpenChange,
  requests,
  origin,
  keyVariable,
  description,
}: RequestSheetProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Popup wide>
        <Dialog.Body>
          <Dialog.Title>API request</Dialog.Title>
          <Dialog.Description>
            {description ?? "What this view reads and writes, with the filters applied now."}
          </Dialog.Description>
          <div className="af-requests">
            {requests.map((r) => (
              <CodeBlock
                key={`${r.method} ${r.path}`}
                title={`${r.method} ${r.path}`}
                code={curlOf(r, origin, keyVariable)}
              />
            ))}
          </div>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button />}>Close</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}
