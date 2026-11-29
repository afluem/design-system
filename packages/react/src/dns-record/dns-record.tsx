import type * as React from "react";
import { CopyButton } from "../copy-button/copy-button.tsx";
import { cx } from "../internal/cx.ts";
import { Status, type StatusKind } from "../status/status.tsx";

export interface DnsRecordProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** What the record is for: "SPF", "DKIM", "Return-Path". */
  name: string;
  /** The record type and host as the DNS provider asks for them: "TXT @". */
  host: string;
  /** The value to publish. */
  expected: string;
  /** What DNS returned, when it differs from the expected value. */
  found?: string;
  status: StatusKind;
  /** The word of the status: "Verified", "Missing", "Mismatch". */
  word: string;
  writeText?: (value: string) => Promise<void>;
}

/** One DNS record to publish: what to set, what was found, and whether they agree. */
export function DnsRecord({
  name,
  host,
  expected,
  found,
  status,
  word,
  writeText,
  className,
  ...rest
}: DnsRecordProps) {
  return (
    <div {...rest} className={cx("af-dns-row", className)}>
      <div className="af-dns-kind">
        <b>{name}</b>
        <span>{host}</span>
      </div>
      <dl className="af-kv">
        <dt>Expected</dt>
        <dd>
          <code>{expected}</code>
          <CopyButton value={expected} label={`Copy ${name} value`} writeText={writeText} />
        </dd>
        {found === undefined ? null : (
          <>
            <dt>Found</dt>
            <dd>
              <code data-invalid="">{found}</code>
            </dd>
          </>
        )}
      </dl>
      <Status status={status}>{word}</Status>
    </div>
  );
}
