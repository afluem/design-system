export type AvatarProps =
  | { kind: "agent"; name?: string; size?: "md" | "lg" }
  | { kind: "person"; name: string; size?: "md" | "lg" };

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

/** A square is an agent, a circle is a person: the shape carries the meaning. */
export function Avatar(props: AvatarProps) {
  const size = props.size === "lg" ? " af-avatar--lg" : "";
  if (props.kind === "agent") {
    const glyph = props.size === "lg" ? 14 : 11;
    return (
      <span
        className={`af-avatar af-avatar--agent${size}`}
        role="img"
        aria-label={props.name ?? "Agent"}
      >
        <svg
          viewBox="0 0 12 12"
          width={glyph}
          height={glyph}
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="1" y="1.6" width="6" height="2.2" rx="1.1" />
          <rect x="3.4" y="4.9" width="7.6" height="2.2" rx="1.1" />
          <rect x="5.4" y="8.2" width="5.6" height="2.2" rx="1.1" />
        </svg>
      </span>
    );
  }
  return (
    <span className={`af-avatar af-avatar--person${size}`} role="img" aria-label={props.name}>
      <span aria-hidden="true">{initials(props.name)}</span>
    </span>
  );
}
