import {
  Button,
  type Column,
  DataTable,
  Delta,
  EmptyState,
  FilterChip,
  ListSearch,
  LoadMore,
  listSearch,
  parseListParams,
  SelectionBar,
  ShortcutsProvider,
  Status,
  ToastProvider,
  useToast,
} from "@afluem/react";
import { useEffect, useMemo, useState } from "react";

type Message = {
  id: string;
  to: string;
  subject: string;
  source: string;
  status: "delivered" | "deferred" | "returned";
  reply: string;
  time: string;
};

const MESSAGES: Message[] = [
  {
    id: "01JDX4Q8ZK3V",
    to: "ops@example.net",
    subject: "Invoice 2026-1184",
    source: "prod-billing",
    status: "deferred",
    reply: "421 4.7.0",
    time: "14:30:52",
  },
  {
    id: "01JDX4Q8ZK3W",
    to: "lena@example.org",
    subject: "Welcome to Acme, Lena",
    source: "Welcome series",
    status: "delivered",
    reply: "250 2.0.0",
    time: "14:31:07",
  },
  {
    id: "01JDX4Q8ZK3X",
    to: "kim@example.com",
    subject: "Your renewal is in 7 days",
    source: "Renewal reminders",
    status: "delivered",
    reply: "250 2.0.0",
    time: "14:30:40",
  },
  {
    id: "01JDX4Q8ZK3Y",
    to: "joao@example.org",
    subject: "Invoice 2026-1183",
    source: "prod-billing",
    status: "returned",
    reply: "550 5.1.1",
    time: "14:30:18",
  },
  {
    id: "01JDX4Q8ZK3Z",
    to: "team@example.org",
    subject: "Weekly digest",
    source: "smtp-relay-01",
    status: "deferred",
    reply: "451 4.7.1",
    time: "14:29:55",
  },
  {
    id: "01JDX4Q8ZK40",
    to: "rafael@example.net",
    subject: "Welcome to Acme, Rafael",
    source: "Welcome series",
    status: "delivered",
    reply: "250 2.0.0",
    time: "14:29:31",
  },
  {
    id: "01JDX4Q8ZK41",
    to: "mia@example.org",
    subject: "Password reset",
    source: "prod-billing",
    status: "delivered",
    reply: "250 2.0.0",
    time: "14:29:02",
  },
];

const STATUS = {
  delivered: { kind: "ok", word: "Delivered" },
  deferred: { kind: "warn", word: "Deferred" },
  returned: { kind: "fail", word: "Returned" },
} as const;

const OPTIONS = { defaultSort: "-time", filterKeys: ["status"] };
const PAGE_SIZE = 4;

const COLUMNS: Column<Message>[] = [
  { id: "to", header: "Recipient", width: 210, sortable: true, cell: (m) => m.to },
  { id: "subject", header: "Subject", cell: (m) => m.subject },
  { id: "source", header: "Source", width: 160, cell: (m) => m.source },
  {
    id: "status",
    header: "Status",
    width: 120,
    cell: (m) => <Status status={STATUS[m.status].kind}>{STATUS[m.status].word}</Status>,
  },
  {
    id: "reply",
    header: "Reply",
    width: 110,
    mono: true,
    cell: (m) => m.reply,
  },
  {
    id: "time",
    header: "Time, UTC",
    width: 110,
    align: "end",
    mono: true,
    sortable: true,
    firstSort: "descending",
    cell: (m) => m.time,
  },
];

function Messages() {
  const [url, setUrl] = useState("?");
  const [shown, setShown] = useState(url);
  const pending = shown !== url;
  useEffect(() => {
    const timer = setTimeout(() => setShown(url), 400);
    return () => clearTimeout(timer);
  }, [url]);

  const params = parseListParams(url, OPTIONS);
  const visible = parseListParams(shown, OPTIONS);
  const go = (changes: Parameters<typeof listSearch>[1]) =>
    setUrl(listSearch(params, changes, OPTIONS));

  const result = useMemo(() => {
    const words = visible.q.toLowerCase().split(/\s+/).filter(Boolean);
    const statuses = visible.filters.status ?? [];
    const rows = MESSAGES.filter(
      (m) =>
        (statuses.length === 0 || statuses.includes(m.status)) &&
        words.every((w) => `${m.to} ${m.subject} ${m.id}`.toLowerCase().includes(w)),
    );
    const sort = visible.sort ?? "-time";
    const key = sort.replace(/^-/, "") as keyof Message;
    rows.sort(
      (a, b) => String(a[key]).localeCompare(String(b[key])) * (sort.startsWith("-") ? -1 : 1),
    );
    return rows;
  }, [visible]);

  const rows = result.slice(0, visible.page * PAGE_SIZE);
  const statuses = params.filters.status ?? [];

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div className="af-toolbar">
        <ListSearch
          value={params.q}
          onSearch={(q) => go({ q })}
          label="Search recipient, subject or message id"
        />
        {statuses.length > 0 ? (
          <FilterChip
            label="Status"
            value={statuses.map((s) => STATUS[s as Message["status"]].word).join(" or ")}
            onRemove={() => go({ filters: {} })}
          />
        ) : (
          <FilterChip
            label="Deferred or returned"
            onClick={() => go({ filters: { status: ["deferred", "returned"] } })}
          />
        )}
      </div>
      <DataTable
        label="Messages"
        columns={COLUMNS}
        rows={rows}
        rowKey={(m) => m.id}
        rowHref={(m) => `#messages/${m.id}`}
        sort={params.sort}
        onSortChange={(sort) => go({ sort })}
        pending={pending}
        rowNavigation
        empty={
          <EmptyState
            icon={
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            }
            title={`No message matches "${visible.q}".`}
            action={
              <Button size="sm" onClick={() => go({ q: "", filters: {} })}>
                Clear filters
              </Button>
            }
          />
        }
        footer={
          <LoadMore
            shown={rows.length}
            total={result.length}
            step={PAGE_SIZE}
            onLoadMore={() => go({ page: visible.page + 1 })}
          />
        }
      />
      <p className="af-mono af-muted" style={{ margin: 0 }}>
        URL: {url}
      </p>
    </div>
  );
}

export default {
  title: "React/Lists",
  component: DataTable,
  subcomponents: { ListSearch, FilterChip, LoadMore, SelectionBar, EmptyState },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "A list whose search, filters, sort and the number of pages on screen live in the URL. Load more adds the next rows under the ones shown. Sorting and filtering run on the server; `parseListParams` and `listSearch` read and write the query string.",
      },
    },
  },
};

export const MessagesList = {
  name: "Messages",
  parameters: {
    docs: {
      description: {
        story:
          "Search, a status filter, sort and pages write the URL shown under the table; defaults stay out of it and a new search goes back to page 1. Rows stay at 60% while the next ones load. Press / to search, J and K to move through rows.",
      },
    },
  },
  render: () => (
    <ShortcutsProvider>
      <Messages />
    </ShortcutsProvider>
  ),
};

type Suppression = { address: string; reason: string; evidence: string };

const SUPPRESSIONS: Suppression[] = [
  { address: "joao@example.org", reason: "Hard bounce", evidence: "550 5.1.1" },
  { address: "ola@example.net", reason: "Hard bounce", evidence: "550 5.1.1" },
  { address: "noor@example.org", reason: "Unsubscribed", evidence: "List-Unsubscribe" },
  { address: "spam-trap@example.com", reason: "Complaint", evidence: "ARF from example.com" },
];

function Suppressions() {
  const [rows, setRows] = useState(SUPPRESSIONS);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const toast = useToast();
  const remove = () => {
    const removed = rows.filter((r) => selected.has(r.address));
    setRows(rows.filter((r) => !selected.has(r.address)));
    setSelected(new Set());
    toast.add({
      title: `Removed ${removed.length} ${removed.length === 1 ? "address" : "addresses"}`,
      description: "Mail to them sends again.",
      undo: () => setRows((current) => [...removed, ...current]),
    });
  };
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <DataTable
        label="Suppressions"
        columns={[
          { id: "address", header: "Address", cell: (r) => r.address },
          { id: "reason", header: "Reason", width: 160, cell: (r) => r.reason },
          { id: "evidence", header: "Evidence", width: 220, mono: true, cell: (r) => r.evidence },
        ]}
        rows={rows}
        rowKey={(r) => r.address}
        rowHref={(r) => `#suppressions/${r.address}`}
        selection={{ selected, onChange: setSelected, label: (r) => `Select ${r.address}` }}
      />
      <SelectionBar count={selected.size}>
        <Button size="sm" disabled={selected.size === 0} onClick={() => setSelected(new Set())}>
          Clear
        </Button>
        <Button size="sm" variant="danger" disabled={selected.size === 0} onClick={remove}>
          Remove {selected.size || ""}
        </Button>
      </SelectionBar>
    </div>
  );
}

export const BulkSelection = {
  parameters: {
    docs: {
      description: {
        story:
          "Select rows, then Remove. The toast offers Undo; the selection bar never leaves, so the page never moves.",
      },
    },
  },
  render: () => (
    <ToastProvider>
      <Suppressions />
    </ToastProvider>
  ),
};

type ProviderRow = { provider: string; sent: number; rate: number; change: number };

const PROVIDER_ROWS: ProviderRow[] = [
  { provider: "Gmail", sent: 256736, rate: 98.9, change: 0.1 },
  { provider: "Microsoft 365", sent: 117417, rate: 97.6, change: -0.4 },
  { provider: "Outlook.com", sent: 78220, rate: 96.4, change: 0 },
  { provider: "Yahoo", sent: 72188, rate: 95.6, change: -1.2 },
];

function ReportTable() {
  const [sort, setSort] = useState<string | null>("-sent");
  const rows = [...PROVIDER_ROWS].sort((a, b) => {
    const key = (sort ?? "-sent").replace("-", "") as "sent" | "rate";
    const sign = sort?.startsWith("-") ? -1 : 1;
    return sign * (a[key] - b[key]);
  });
  return (
    <DataTable
      label="Delivered rate by provider, last 7 days"
      columns={[
        { id: "provider", header: "Provider", cell: (r) => r.provider },
        {
          id: "sent",
          header: "Sent",
          width: 140,
          align: "end",
          mono: true,
          sortable: true,
          firstSort: "descending",
          cell: (r) => r.sent.toLocaleString("en-US"),
        },
        {
          id: "rate",
          header: "Delivered rate",
          width: 140,
          align: "end",
          mono: true,
          sortable: true,
          firstSort: "descending",
          cell: (r) => `${r.rate.toFixed(1)}%`,
        },
        {
          id: "change",
          header: "Change",
          width: 120,
          align: "end",
          cell: (r) => <Delta value={r.change} unit="pt" better="up" quiet />,
        },
      ]}
      rows={rows}
      rowKey={(r) => r.provider}
      sort={sort}
      onSortChange={setSort}
      totals={{ provider: "Total", sent: "524,561", rate: "98.0%" }}
    />
  );
}

export const Totals = {
  parameters: {
    docs: {
      description: {
        story:
          "A report's table: number columns sort with the arrow before the header, so the header ends on the numbers' edge, and the totals close the table in 600 over a `line-strong` rule.",
      },
    },
  },
  render: () => <ReportTable />,
};
