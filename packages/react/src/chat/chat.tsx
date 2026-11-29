import type * as React from "react";
import { Avatar } from "../avatar/avatar.tsx";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";

/** A conversation between people and the agent, oldest first. */
export function Thread({ className, ...rest }: React.ComponentProps<"div">) {
  return <div {...rest} className={cx("af-thread", className)} />;
}

export interface MessageProps extends Omit<React.ComponentProps<"article">, "children"> {
  /** "agent", or the person's name. The avatar's shape says which: square or circle. */
  from: "agent" | (string & {});
  time: string;
  /** Paragraphs, and what the message carries: a file, a readout, a proposal. */
  children: React.ReactNode;
}

export function Message({ from, time, className, children, ...rest }: MessageProps) {
  const agent = from === "agent";
  return (
    <article {...rest} className={cx("af-msg", className)}>
      <span aria-hidden="true">
        {agent ? <Avatar kind="agent" size="lg" /> : <Avatar kind="person" name={from} size="lg" />}
      </span>
      <div>
        <div className="af-msg-head">
          <b>{agent ? "Agent" : from}</b>
          <time>{time}</time>
        </div>
        <div className="af-msg-body">{children}</div>
      </div>
    </article>
  );
}

export interface FileAttachmentProps extends Omit<React.ComponentProps<"div">, "children"> {
  name: string;
  /** Its size in the terms that matter: "1,240 rows, 6 columns, 84 KB". */
  detail?: React.ReactNode;
  action?: React.ReactNode;
  /** A preview of the content, such as the first rows in a bare `DataTable`. */
  children?: React.ReactNode;
}

/** A file in a message: what it is, how big, and its first rows. */
export function FileAttachment({
  name,
  detail,
  action,
  className,
  children,
  ...rest
}: FileAttachmentProps) {
  return (
    <div {...rest} className={cx("af-file", className)}>
      <div className="af-file-head">
        <span className="af-file-icon" aria-hidden="true">
          <Icon name="file" />
        </span>
        <div>
          <b>{name}</b>
          {detail ? <small>{detail}</small> : null}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export interface ReadoutItem {
  id: string;
  /** "ok" is ready, "warn" was handled and is worth a look, "fail" was left out. */
  tone: "ok" | "warn" | "fail";
  /** What was found, with its count: "12 duplicate addresses". */
  title: React.ReactNode;
  /** What the agent did about it. */
  detail?: React.ReactNode;
  action?: React.ReactNode;
}

const TONE_WORD = { ok: "Ready", warn: "Check", fail: "Left out" } as const;

/** What the agent found in what it was given, before it proposes anything. */
export function Readout({
  items,
  className,
  ...rest
}: { items: ReadoutItem[] } & Omit<React.ComponentProps<"ul">, "children">) {
  return (
    <ul {...rest} className={cx("af-readout", className)}>
      {items.map((item) => (
        <li key={item.id} className="af-readout-row">
          <span className={`af-${item.tone}`}>
            <Icon name={item.tone} />
            <span className="af-sr">{TONE_WORD[item.tone]}: </span>
          </span>
          <div>
            <b>{item.title}</b>
            {item.detail ? <small>{item.detail}</small> : null}
          </div>
          {item.action ?? <span />}
        </li>
      ))}
    </ul>
  );
}

export interface ProposalStep {
  id: string;
  /** "Trigger", "Send", "Wait", "Branch". */
  kind: string;
  text: React.ReactNode;
  /** Who wrote this step's content and its state: an `Avatar` and a word. */
  state?: React.ReactNode;
}

export interface ProposalProps extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode;
  /** Its size in one line: "3 emails over 7 days, 1,225 contacts". */
  summary?: React.ReactNode;
  /** Where it stands: a `Status`. An agent's proposal starts as a draft. */
  status?: React.ReactNode;
  steps: ProposalStep[];
  /** The ways forward, primary first. */
  actions?: React.ReactNode;
  /** What still needs a person: "3 emails need approval". */
  note?: React.ReactNode;
}

/** What the agent proposes to build, step by step. Nothing in it runs until a person approves. */
export function Proposal({
  title,
  summary,
  status,
  steps,
  actions,
  note,
  className,
  ...rest
}: ProposalProps) {
  return (
    <section {...rest} className={cx("af-proposal", className)}>
      <div className="af-proposal-head">
        <div>
          <h3>{title}</h3>
          {summary ? <p>{summary}</p> : null}
        </div>
        {status}
      </div>
      <ol className="af-steps">
        {steps.map((step) => (
          <li key={step.id}>
            <span className="af-step-kind">{step.kind}</span>
            <span>{step.text}</span>
            {step.state ? <span className="af-author">{step.state}</span> : <span />}
          </li>
        ))}
      </ol>
      {actions || note ? (
        <div className="af-proposal-foot">
          {actions}
          {note ? <small>{note}</small> : null}
        </div>
      ) : null}
    </section>
  );
}
