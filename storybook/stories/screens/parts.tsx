import {
  type Author,
  AuthorAvatar,
  type Check,
  type Column,
  ListSearch,
  LoadMore,
} from "@afluem/react";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";

export const CLAUDE: Author = { agent: "Claude Code, Ana Souza" };
export const CURSOR: Author = { agent: "Cursor, Tiago Ferraz" };

export const HELVETICA = "Helvetica, Arial, sans-serif";
export const EMAIL_TEXT: CSSProperties = { margin: 0, fontSize: 15, lineHeight: "23px" };

export const ACME_LOGO = (
  <div style={{ font: `700 20px/1 ${HELVETICA}`, letterSpacing: "-0.02em" }}>acme</div>
);

export const emailFooter = (paddingTop: number): CSSProperties => ({
  margin: 0,
  paddingTop,
  borderTop: "1px solid #e5e7eb",
  fontSize: 12,
  lineHeight: "18px",
  color: "#6b7280",
});

export const dash = <span className="af-muted">-</span>;
export const mono = (text: ReactNode) => <span className="af-mono">{text}</span>;
export const muted = (text: ReactNode) => <span className="af-muted">{text}</span>;
export const actionsHeader = <span className="af-sr">Actions</span>;

export const slug = (text: string) => text.toLowerCase().replace(/\s+/g, "-");
export const hour = (h: number) => `${String(h % 24).padStart(2, "0")}:00`;

export const numeric = <Row,>(
  id: string,
  header: ReactNode,
  width: number,
  cell: (row: Row) => ReactNode,
): Column<Row> => ({ id, header, width, align: "end", mono: true, cell });

export const passed = (id: string, title: string, value: string, detail?: ReactNode): Check => ({
  id,
  status: "ok",
  title,
  value,
  detail,
});

export function AuthorLine({ by, children }: { by: Author; children: ReactNode }) {
  return (
    <span className="af-author">
      <AuthorAvatar by={by} />
      {children}
    </span>
  );
}

export const authorWhen = (by: Author, when: string) => (
  <AuthorLine by={by}>
    <span className="af-mono">{when}</span>
  </AuthorLine>
);

export const person = (name: string, note: ReactNode) => (
  <AuthorLine by={name}>
    <b>{name}</b> {note}
  </AuthorLine>
);

export function Search({ label }: { label: string }) {
  const [q, setQ] = useState("");
  return <ListSearch value={q} onSearch={setQ} label={label} />;
}

export function More({ total, keysHint = false }: { total: number; keysHint?: boolean }) {
  const [shown, setShown] = useState(25);
  const [loading, setLoading] = useState(false);
  return (
    <LoadMore
      shown={shown}
      total={total}
      loading={loading}
      keysHint={keysHint}
      onLoadMore={() => {
        setLoading(true);
        window.setTimeout(() => {
          setShown((n) => n + 25);
          setLoading(false);
        }, 400);
      }}
    />
  );
}

export function useHashParam<Id extends string>(name: string, ids: readonly Id[], initial: Id): Id {
  const [value, setValue] = useState<Id>(initial);
  useEffect(() => {
    const read = () => {
      const id = new URLSearchParams(window.location.hash.split("?")[1] ?? "").get(name);
      if (ids.includes(id as Id)) setValue(id as Id);
    };
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [name, ids]);
  return value;
}
