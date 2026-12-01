import { Avatar } from "./avatar.tsx";

/**
 * Who wrote something: a person's name, an agent connection as `{ agent: "Claude Code, Ana Souza" }`
 * (the client and the person who connected it), or "agent" when no connection is known.
 */
export type Author = "agent" | { agent: string } | (string & {});

/** Whether an author is an agent, so its avatar is a square. */
export function isAgent(by: Author): boolean {
  return typeof by !== "string" || by === "agent";
}

/** The name an author is shown by: the connection, the person, or "Agent". */
export function authorName(by: Author): string {
  if (typeof by !== "string") return by.agent;
  return by === "agent" ? "Agent" : by;
}

export interface AuthorAvatarProps {
  /** A person's name, `{ agent: "Claude Code, Ana Souza" }`, or "agent". */
  by: Author;
  /** 20px, or 28px large. */
  size?: "md" | "lg";
}

/** The avatar of an author: a square named for the agent connection, or a circle for a person. */
export function AuthorAvatar({ by, size }: AuthorAvatarProps) {
  return isAgent(by) ? (
    <Avatar kind="agent" name={authorName(by)} size={size} />
  ) : (
    <Avatar kind="person" name={authorName(by)} size={size} />
  );
}
