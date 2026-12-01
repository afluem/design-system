import type * as React from "react";
import { type Author, AuthorAvatar, authorName } from "../avatar/author.tsx";
import { cx } from "../internal/cx.ts";

const avatar = (by: Author) => <AuthorAvatar by={by} />;

export interface TemplateEditorProps extends React.ComponentProps<"div"> {
  /** The email's own ground and text colors. */
  surface: string;
  ink: string;
}

/** An email laid out block by block, with who last wrote each block in the margin. */
export function TemplateEditor({ surface, ink, className, style, ...rest }: TemplateEditorProps) {
  return (
    <div
      {...rest}
      className={cx("af-editor", className)}
      style={
        { "--af-email-surface": surface, "--af-email-ink": ink, ...style } as React.CSSProperties
      }
    />
  );
}

export interface EditorRowProps extends React.ComponentProps<"div"> {
  /** Who last wrote this part: an agent connection (`{ agent: "Claude Code, Ana Souza" }`), or a person's name. */
  by: Author;
}

export function EditorRow({ by, className, children, ...rest }: EditorRowProps) {
  return (
    <div {...rest} className={cx("af-editor-row", className)}>
      <span>{avatar(by)}</span>
      {children}
    </div>
  );
}

export interface EditorBlockProps extends React.ComponentProps<"div"> {
  selected?: boolean;
}

/** One block of the email, in the email's own markup. */
export function EditorBlock({ selected = false, className, ...rest }: EditorBlockProps) {
  return (
    <div
      {...rest}
      className={cx("af-editor-block", selected && "af-editor-block--selected", className)}
    />
  );
}

export interface EmailMetaProps extends Omit<React.ComponentProps<"div">, "children"> {
  subject: React.ReactNode;
  /** The preview text an inbox shows after the subject. */
  preview?: React.ReactNode;
  from: React.ReactNode;
}

/** What the inbox shows before the email is opened. */
export function EmailMeta({ subject, preview, from, className, ...rest }: EmailMetaProps) {
  return (
    <div {...rest} className={cx("af-email-meta", className)}>
      <div>
        <span>Subject</span> {subject}
      </div>
      {preview ? (
        <div>
          <span>Preview</span> {preview}
        </div>
      ) : null}
      <div>
        <span>From</span> {from}
      </div>
    </div>
  );
}

export interface ChangeNoteProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Who made the change: an agent connection, or a person's name. */
  by: Author;
  /** What they did and when: "edited the agent's draft, 14:21". */
  summary: React.ReactNode;
  /** The text before and after. */
  before: React.ReactNode;
  after: React.ReactNode;
  actions?: React.ReactNode;
}

/** Who changed a block, and from what to what. It sits on the block it is about. */
export function ChangeNote({
  by,
  summary,
  before,
  after,
  actions,
  className,
  ...rest
}: ChangeNoteProps) {
  return (
    <div {...rest} className={cx("af-change", className)} role="note">
      <span className="af-author">
        <span aria-hidden="true">{avatar(by)}</span>
        <b>{authorName(by)}</b> {summary}
      </span>
      <div className="af-diff">
        <del>
          <span className="af-sr">Was: </span>
          {before}
        </del>
        <ins>
          <span className="af-sr">Now: </span>
          {after}
        </ins>
      </div>
      {actions ? <div className="af-change-actions">{actions}</div> : null}
    </div>
  );
}

export interface AuthorShareProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Who wrote how many blocks, largest first. */
  parts: { by: Author; blocks: number }[];
}

/** How much of this version each author wrote, by blocks. */
export function AuthorShare({ parts, className, ...rest }: AuthorShareProps) {
  const total = parts.reduce((sum, part) => sum + part.blocks, 0) || 1;
  return (
    <div {...rest} className={cx("af-share", className)}>
      <div className="af-share-bar" aria-hidden="true">
        {parts.map((part) => (
          <span
            key={authorName(part.by)}
            style={{ width: `${Math.round((part.blocks / total) * 100)}%` }}
          />
        ))}
      </div>
      <div className="af-share-legend">
        {parts.map((part) => (
          <span key={authorName(part.by)} className="af-author">
            <span aria-hidden="true">{avatar(part.by)}</span>
            {authorName(part.by)}, {part.blocks} {part.blocks === 1 ? "block" : "blocks"}
          </span>
        ))}
      </div>
    </div>
  );
}
