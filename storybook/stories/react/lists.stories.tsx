import {
  Button,
  type Column,
  DataTable,
  Delta,
  EmptyState,
  FilterChip,
  Highlight,
  KeyValue,
  LinkList,
  ListSearch,
  LoadMore,
  listSearch,
  Peek,
  parseListParams,
  Section,
  SelectionBar,
  ShareBar,
  ShortcutsProvider,
  Status,
  Tabs,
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
  subcomponents: {
    ListSearch,
    FilterChip,
    LoadMore,
    SelectionBar,
    EmptyState,
    Tabs,
    LinkList,
    Section,
    Peek,
    Highlight,
  },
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

type Source = {
  id: string;
  name: string;
  kind: string;
  domain: string;
  messages: number;
  spf: number;
  dkim: number;
  ips: { ip: string; ptr: string; messages: number; spf: string; dkim: string }[];
  fix?: string;
};

const FAILING: Source[] = [
  {
    id: "sendgrid",
    name: "SendGrid",
    kind: "Known sender sendgrid.net",
    domain: "news.example.com",
    messages: 11190,
    spf: 0,
    dkim: 0.62,
    ips: [
      {
        ip: "192.0.2.60",
        ptr: "o1.ptr4021.sendgrid.net",
        messages: 6714,
        spf: "pass, not aligned",
        dkim: "pass 62%",
      },
      {
        ip: "192.0.2.61",
        ptr: "o2.ptr4021.sendgrid.net",
        messages: 4476,
        spf: "pass, not aligned",
        dkim: "pass 62%",
      },
    ],
    fix: "Authenticate news.example.com in SendGrid so every message carries DKIM d=news.example.com.",
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    kind: "Known sender mcsv.net",
    domain: "news.example.com",
    messages: 10947,
    spf: 0,
    dkim: 0,
    ips: [
      {
        ip: "192.0.2.80",
        ptr: "mail131.atl221.mcsv.net",
        messages: 10947,
        spf: "pass, not aligned",
        dkim: "fail, not aligned",
      },
    ],
    fix: "Publish the two CNAME records Mailchimp shows under Domains, then verify news.example.com there.",
  },
  {
    id: "zendesk",
    name: "Zendesk",
    kind: "Known sender zendesk.com",
    domain: "example.com",
    messages: 126,
    spf: 0.12,
    dkim: 0.97,
    ips: [
      {
        ip: "192.0.2.90",
        ptr: "out3.smtp.zendesk.com",
        messages: 126,
        spf: "fail",
        dkim: "pass 97%",
      },
    ],
  },
];

const passTone = (v: number) => (v >= 0.95 ? "neutral" : v >= 0.5 ? "warn" : "fail");
const percent = (v: number) => `${(v * 100).toFixed(v === 0 || v === 1 ? 0 : 1)}%`;

function Sources() {
  const [open, setOpen] = useState<Set<string>>(new Set(["sendgrid"]));
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <Tabs
        label="DMARC result"
        current="noncompliant"
        tabs={[
          { id: "compliant", label: "Compliant", href: "#compliant", count: 7 },
          {
            id: "noncompliant",
            label: "Non-compliant",
            href: "#noncompliant",
            count: 3,
            tone: "warn",
          },
          { id: "threat", label: "Threat", href: "#threat", count: 3, tone: "fail" },
          { id: "forwarded", label: "Forwarded", href: "#forwarded", count: 2 },
        ]}
      />
      <DataTable
        label="Non-compliant sources"
        columns={[
          { id: "source", header: "Source", cell: (r) => r.name, detail: (r) => r.kind },
          { id: "domain", header: "Domain", width: 190, mono: true, cell: (r) => r.domain },
          {
            id: "messages",
            header: "Messages",
            width: 110,
            align: "end",
            mono: true,
            cell: (r) => r.messages.toLocaleString("en-US"),
          },
          {
            id: "spf",
            header: "SPF aligned",
            width: 170,
            cell: (r) => (
              <ShareBar value={r.spf} tone={passTone(r.spf)}>
                {percent(r.spf)}
              </ShareBar>
            ),
          },
          {
            id: "dkim",
            header: "DKIM aligned",
            width: 170,
            cell: (r) => (
              <ShareBar value={r.dkim} tone={passTone(r.dkim)}>
                {percent(r.dkim)}
              </ShareBar>
            ),
          },
        ]}
        rows={FAILING}
        rowKey={(r) => r.id}
        expansion={{
          open,
          onOpenChange: setOpen,
          label: (r) => `Addresses of ${r.name}`,
          rows: (r) =>
            r.ips.map((ip) => ({
              key: ip.ip,
              cells: {
                source: (
                  <>
                    <span className="af-mono">{ip.ip}</span>
                    <br />
                    <span className="af-muted af-mono">{ip.ptr}</span>
                  </>
                ),
                domain: <Status status="warn">Delivered</Status>,
                messages: ip.messages.toLocaleString("en-US"),
                spf: <span className="af-mono af-fail">{ip.spf}</span>,
                dkim: <span className="af-mono af-warn">{ip.dkim}</span>,
              },
            })),
          note: (r) =>
            r.fix ? (
              <>
                <b>To fix</b>
                <span>{r.fix}</span>
              </>
            ) : null,
        }}
        footer={<span>3 sources, 22,263 messages</span>}
      />
    </div>
  );
}

export const ExpandableRows = {
  parameters: {
    docs: {
      description: {
        story:
          "A row opens to show the rows under it in the same columns, here the addresses of a sending source with their PTR, and a note across the columns with what to fix. Tab counts take the tone of what they count when it needs attention.",
      },
    },
  },
  render: () => <Sources />,
};

export const LinksToRecords = {
  parameters: {
    docs: {
      description: {
        story:
          "A list where each row is one link to a record's page: the name, at most one line under it, and one fact at the end. Everything else is on the record's page. Sections title groups of rows, with a total at the right.",
      },
    },
  },
  render: () => (
    <div className="af-stack af-stack--loose">
      <LinkList
        label="Domains"
        rows={[
          {
            id: "dom_01",
            href: "#example.com",
            title: "example.com",
            mono: true,
            end: <Status status="fail">Failing</Status>,
          },
          {
            id: "dom_02",
            href: "#example.org",
            title: "example.org",
            mono: true,
            end: <Status status="warn">Needs attention</Status>,
          },
          {
            id: "dom_03",
            href: "#example.net",
            title: "example.net",
            mono: true,
            end: <Status status="ok">Verified</Status>,
          },
        ]}
      />
      <Section
        title="transactional"
        description="Sends for prod-billing, prod-auth"
        aside="10,032 sent, 24h"
      >
        <LinkList
          label="Addresses of transactional"
          rows={[
            {
              id: "203.0.113.24",
              href: "#203.0.113.24",
              title: "203.0.113.24",
              mono: true,
              detail: "mail1.example.com, 4,466 sent",
              end: <Status status="ok">Active</Status>,
            },
            {
              id: "203.0.113.25",
              href: "#203.0.113.25",
              title: "203.0.113.25",
              mono: true,
              detail: "5,566 sent",
              end: <Status status="warn">No PTR</Status>,
            },
          ]}
          footer={<span>2 of 2</span>}
        />
      </Section>
    </div>
  ),
};

const PEEK_ROWS = [
  {
    id: "msg_7K2D9Q6AA",
    to: "ole@example.com",
    subject: "Disk usage above 80% on app-5961",
    status: "deferred",
    reply: "421 4.7.28",
  },
  {
    id: "msg_7K2D9Q4MB",
    to: "marta@example.org",
    subject: "Your receipt from Acme",
    status: "deferred",
    reply: "421 4.7.28",
  },
  {
    id: "msg_7K2D9Q1RX",
    to: "lucas.prado@example.net",
    subject: "Invoice 2026-4133",
    status: "returned",
    reply: "550 5.1.1",
  },
] as const;

function PeekDemo() {
  const [peeked, setPeeked] = useState<string | undefined>("msg_7K2D9Q4MB");
  const row = PEEK_ROWS.find((r) => r.id === peeked);
  return (
    <ShortcutsProvider defaultEnabled>
      <LinkList
        label="Messages"
        navigation
        peeked={peeked}
        onPeek={(id) => setPeeked(id === peeked ? undefined : id)}
        rows={PEEK_ROWS.map((r) => ({
          id: r.id,
          href: `#${r.id}`,
          title: <Highlight text={r.to} query="example.org" />,
          detail: (
            <>
              <Highlight text={r.subject} query="receipt" />{" "}
              <span className="af-mono">{r.reply}</span>
            </>
          ),
          end: (
            <Status status={r.status === "returned" ? "fail" : "warn"}>
              {r.status === "returned" ? "Returned" : "Deferred"}
            </Status>
          ),
        }))}
      />
      <Peek
        open={Boolean(row)}
        title={row?.to}
        description={row?.subject}
        onClose={() => setPeeked(undefined)}
        footer={
          <>
            <span>J and K move, Esc closes</span>
            <Button size="sm" variant="primary" render={<a href={`#${row?.id}`} />}>
              Open
            </Button>
          </>
        }
      >
        <KeyValue
          wide
          items={[
            { label: "Id", value: row?.id ?? "", mono: true, copy: true },
            { label: "Last reply", value: row?.reply ?? "", mono: true },
          ]}
        />
      </Peek>
    </ShortcutsProvider>
  );
}

export const PeekFromAList = {
  parameters: {
    docs: {
      description: {
        story:
          "J and K move through the rows of the one list a page is about; Space opens the focused row's preview beside the list, J and K carry it along, Escape closes it and Enter opens the record. A search marks where it matched with `Highlight`.",
      },
    },
  },
  render: () => <PeekDemo />,
};
