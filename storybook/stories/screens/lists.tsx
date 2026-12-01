import {
  Avatar,
  Button,
  type Column,
  DataTable,
  FilterChip,
  IconButton,
  ListSearch,
  LoadMore,
  PageHeader,
  Segmented,
  SelectionBar,
  Status,
  type StatusKind,
  Toolbar,
} from "@afluem/react";
import { useState } from "react";
import { Console, Ico } from "./console.tsx";

const dash = <span className="af-muted">-</span>;

type Source = { kind: "journey" | "newsletter" | "key"; name: string };

const source = ({ kind, name }: Source) => (
  <span className={kind === "key" ? "af-mono af-muted" : "af-muted"}>{name}</span>
);

export function Author({ by, when }: { by: "agent" | string; when: string }) {
  return (
    <span className="af-author">
      {by === "agent" ? <Avatar kind="agent" /> : <Avatar kind="person" name={by} />}
      <span className="af-mono">{when}</span>
    </span>
  );
}

export function Search({ label }: { label: string }) {
  const [q, setQ] = useState("");
  return <ListSearch value={q} onSearch={setQ} label={label} />;
}

function More({ total, keysHint }: { total: number; keysHint: boolean }) {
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

export const footer = (total: number, keysHint = false) => (
  <More total={total} keysHint={keysHint} />
);

type Message = {
  to: string;
  subject: string;
  source: Source;
  status: StatusKind;
  word: string;
  reply: string;
  time: string;
  tries: number;
};

const journey = (name: string): Source => ({ kind: "journey", name });
const key = (name: string): Source => ({ kind: "key", name });

const MESSAGES: Message[] = [
  {
    to: "lena@example.org",
    subject: "Welcome to Acme, Lena",
    source: journey("Welcome series"),
    status: "ok",
    word: "Delivered",
    reply: "250 2.0.0",
    time: "14:31:07",
    tries: 1,
  },
  {
    to: "ops@example.net",
    subject: "Invoice 2026-1184",
    source: key("prod-billing"),
    status: "warn",
    word: "Deferred",
    reply: "421 4.7.0",
    time: "14:30:52",
    tries: 3,
  },
  {
    to: "kim@example.com",
    subject: "Your renewal is in 7 days",
    source: journey("Renewal reminders"),
    status: "ok",
    word: "Delivered",
    reply: "250 2.0.0",
    time: "14:30:40",
    tries: 1,
  },
  {
    to: "joao@example.org",
    subject: "Invoice 2026-1183",
    source: key("prod-billing"),
    status: "fail",
    word: "Returned",
    reply: "550 5.1.1",
    time: "14:30:18",
    tries: 1,
  },
  {
    to: "team@example.org",
    subject: "Weekly digest",
    source: key("smtp-relay-01"),
    status: "warn",
    word: "Deferred",
    reply: "451 4.7.1",
    time: "14:29:55",
    tries: 2,
  },
  {
    to: "rafael@example.net",
    subject: "Welcome to Acme, Rafael",
    source: journey("Welcome series"),
    status: "ok",
    word: "Delivered",
    reply: "250 2.0.0",
    time: "14:29:31",
    tries: 1,
  },
  {
    to: "mia@example.org",
    subject: "Password reset",
    source: key("prod-billing"),
    status: "ok",
    word: "Delivered",
    reply: "250 2.0.0",
    time: "14:29:02",
    tries: 1,
  },
];

const MESSAGE_COLUMNS: Column<Message>[] = [
  { id: "to", header: "Recipient", width: 230, cell: (m) => m.to },
  { id: "subject", header: "Subject", cell: (m) => m.subject },
  { id: "source", header: "Source", width: 150, cell: (m) => source(m.source) },
  {
    id: "status",
    header: "Status",
    width: 120,
    cell: (m) => (
      <Status
        status={m.status}
        icon={m.word === "Deferred" ? <Ico name="clock" size={14} /> : undefined}
      >
        {m.word}
      </Status>
    ),
  },
  {
    id: "reply",
    header: "Reply",
    width: 110,
    mono: true,
    cell: (m) => m.reply,
  },
  { id: "time", header: "Time, UTC", width: 100, align: "end", mono: true, cell: (m) => m.time },
  { id: "tries", header: "Tries", width: 80, align: "end", mono: true, cell: (m) => m.tries },
];

const october = (to: string, name: string, time: string, returned = false): Message => ({
  to,
  subject: `What changed in October, ${name}`,
  source: { kind: "newsletter", name: "October product update" },
  status: returned ? "fail" : "ok",
  word: returned ? "Returned" : "Delivered",
  reply: returned ? "550 5.1.1" : "250 2.0.0",
  time,
  tries: 1,
});

const NEWSLETTER_MESSAGES: Message[] = [
  october("selin.vasquez@example.org", "Selin", "11-03 09:14"),
  october("rafael@example.net", "Rafael", "11-03 09:14"),
  october("lena@example.org", "Lena", "11-03 09:13"),
  october("noor.okafor@example.net", "Noor", "11-03 09:13", true),
  october("tomas@example.org", "Tomas", "11-03 09:12"),
  october("marta@example.net", "Marta", "11-03 09:12"),
  october("yara.rossi2@example.com", "Yara", "11-03 09:11"),
];

export function MessagesScreen({ newsletter = false }: { newsletter?: boolean } = {}) {
  const [range, setRange] = useState("24h");
  const [sent, setSent] = useState(newsletter);
  const rows = sent ? NEWSLETTER_MESSAGES : MESSAGES;
  return (
    <Console view="infrastructure" page="messages">
      <PageHeader crumbs="Infrastructure" title="Messages" actions={<Button>Export CSV</Button>} />
      <Toolbar
        end={
          sent ? undefined : (
            <Segmented
              label="Range"
              value={range}
              onValueChange={setRange}
              options={["1h", "24h", "7d"].map((value) => ({ value, label: value }))}
            />
          )
        }
      >
        <Search label="Search recipient, subject or message id" />
        {sent ? (
          <FilterChip
            label="Newsletter"
            value="October product update"
            onRemove={() => setSent(false)}
          />
        ) : null}
        <FilterChip label="Source" />
        <FilterChip label="Domain" />
        <FilterChip label="IP pool" />
      </Toolbar>
      <DataTable
        label="Messages"
        columns={
          sent
            ? MESSAGE_COLUMNS.map((c) => (c.id === "time" ? { ...c, width: 120 } : c))
            : MESSAGE_COLUMNS
        }
        rows={rows}
        rowKey={(m) => m.to}
        rowHref={(m) => `#infrastructure/messages/${m.to}`}
        rowNavigation
        footer={footer(sent ? 12411 : 18402, true)}
      />
    </Console>
  );
}

type Suppression = {
  address: string;
  status: StatusKind;
  reason: string;
  evidence: string;
  source: Source | null;
  added: string;
};

const SUPPRESSIONS: Suppression[] = [
  {
    address: "joao@example.org",
    status: "fail",
    reason: "Hard bounce",
    evidence: "550 5.1.1",
    source: key("prod-billing"),
    added: "14:30",
  },
  {
    address: "ola@example.net",
    status: "fail",
    reason: "Hard bounce",
    evidence: "550 5.1.1",
    source: journey("Renewal reminders"),
    added: "28 Nov",
  },
  {
    address: "noor@example.org",
    status: "unknown",
    reason: "Unsubscribed",
    evidence: "List-Unsubscribe",
    source: journey("Product updates"),
    added: "27 Nov",
  },
  {
    address: "spam-trap@example.com",
    status: "warn",
    reason: "Complaint",
    evidence: "ARF from example.com",
    source: journey("Black Friday reminder"),
    added: "27 Nov",
  },
  {
    address: "old@example.net",
    status: "unknown",
    reason: "Added by hand",
    evidence: "Ana Souza",
    source: null,
    added: "12 Nov",
  },
];

const SUPPRESSION_COLUMNS: Column<Suppression>[] = [
  { id: "address", header: "Address", width: 260, cell: (s) => s.address },
  {
    id: "reason",
    header: "Reason",
    width: 160,
    cell: (s) => (
      <Status
        status={s.status}
        icon={s.status === "unknown" ? <Ico name="ban" size={14} /> : undefined}
      >
        {s.reason}
      </Status>
    ),
  },
  {
    id: "evidence",
    header: "Evidence",
    width: 200,
    mono: true,
    cell: (s) => <span className="af-muted">{s.evidence}</span>,
  },
  { id: "source", header: "Source", cell: (s) => (s.source ? source(s.source) : dash) },
  { id: "added", header: "Added", width: 100, align: "end", mono: true, cell: (s) => s.added },
  {
    id: "actions",
    header: <span className="af-sr">Actions</span>,
    width: 52,
    cell: (s) => (
      <IconButton label={`More actions for ${s.address}`}>
        <Ico name="more" />
      </IconButton>
    ),
  },
];

export function SuppressionsScreen() {
  return (
    <Console view="infrastructure" page="suppressions">
      <PageHeader
        crumbs="Infrastructure"
        title="Suppressions"
        count="1,204"
        actions={
          <>
            <Button>Export CSV</Button>
            <Button variant="primary">
              <Ico name="plus" />
              Add address
            </Button>
          </>
        }
      />
      <Toolbar>
        <Search label="Search address" />
        <FilterChip label="Reason" />
        <FilterChip label="Source" />
      </Toolbar>
      <DataTable
        label="Suppressions"
        columns={SUPPRESSION_COLUMNS}
        rows={SUPPRESSIONS}
        rowKey={(s) => s.address}
        rowHref={(s) => `#infrastructure/suppressions/${s.address}`}
        rowNavigation
        footer={footer(1204)}
      />
    </Console>
  );
}

export type Journey = {
  name: string;
  status: StatusKind;
  word: string;
  icon?: string;
  trigger: string;
  inside: string | null;
  sent: string | null;
  delivered: string | null;
  by: string;
  when: string;
};

export const JOURNEYS: Journey[] = [
  {
    name: "Welcome series",
    status: "ok",
    word: "Live",
    trigger: "Import, trial-signups-nov.csv",
    inside: "1,037",
    sent: "1,650",
    delivered: "97.9%",
    by: "agent",
    when: "14:26",
  },
  {
    name: "Renewal reminders",
    status: "ok",
    word: "Live",
    trigger: "Event, subscription.renews_in_7d",
    inside: "214",
    sent: "7,610",
    delivered: "98.6%",
    by: "Ana Souza",
    when: "25 Nov",
  },
  {
    name: "Product updates",
    status: "warn",
    word: "Paused",
    icon: "pause",
    trigger: "Segment, Opted in to updates",
    inside: "0",
    sent: "552",
    delivered: "97.1%",
    by: "Carla Mendes",
    when: "20 Nov",
  },
  {
    name: "Win back quiet trials",
    status: "unknown",
    word: "Draft",
    trigger: "Segment, No login in 14 days",
    inside: null,
    sent: null,
    delivered: null,
    by: "Tiago Ferraz",
    when: "Yesterday",
  },
  {
    name: "Black Friday reminder",
    status: "unknown",
    word: "Ended",
    icon: "ok",
    trigger: "Date, 2026-11-27 09:00 UTC",
    inside: null,
    sent: "4,118",
    delivered: "98.2%",
    by: "Carla Mendes",
    when: "27 Nov",
  },
];

const JOURNEY_COLUMNS: Column<Journey>[] = [
  { id: "name", header: "Journey", cell: (j) => j.name },
  {
    id: "status",
    header: "Status",
    width: 110,
    cell: (j) => (
      <Status status={j.status} icon={j.icon ? <Ico name={j.icon} size={14} /> : undefined}>
        {j.word}
      </Status>
    ),
  },
  {
    id: "trigger",
    header: "Trigger",
    width: 260,
    cell: (j) => <span className="af-muted">{j.trigger}</span>,
  },
  {
    id: "inside",
    header: "In it now",
    width: 110,
    align: "end",
    mono: true,
    cell: (j) => j.inside ?? dash,
  },
  {
    id: "sent",
    header: "Sent, 7 days",
    width: 120,
    align: "end",
    mono: true,
    cell: (j) => j.sent ?? dash,
  },
  {
    id: "delivered",
    header: "Delivered",
    width: 100,
    align: "end",
    mono: true,
    cell: (j) => j.delivered ?? dash,
  },
  {
    id: "change",
    header: "Last change",
    width: 140,
    cell: (j) => <Author by={j.by} when={j.when} />,
  },
];

export function JourneyListScreen() {
  const [archive, setArchive] = useState("active");
  return (
    <Console view="messaging" page="journeys">
      <PageHeader
        title="Journeys"
        count={5}
        actions={
          <>
            <Button>
              <Ico name="plus" />
              New journey
            </Button>
            <Button variant="primary">
              <Ico name="chat" />
              Ask the agent
            </Button>
          </>
        }
      />
      <Toolbar
        end={
          <Segmented
            label="Archive"
            value={archive}
            onValueChange={setArchive}
            options={[
              { value: "active", label: "Active" },
              { value: "archived", label: "Archived" },
            ]}
          />
        }
      >
        <Search label="Search journeys" />
        <FilterChip label="Status" />
        <FilterChip label="Trigger" />
        <FilterChip label="Last change by" />
      </Toolbar>
      <DataTable
        label="Journeys"
        columns={JOURNEY_COLUMNS}
        rows={JOURNEYS}
        rowKey={(j) => j.name}
        rowHref={(j) => `#messaging/journeys/${j.name}`}
        rowNavigation
        footer={footer(5)}
      />
    </Console>
  );
}

type Check = [StatusKind, number];

type Template = {
  name: string;
  journey: string;
  status: StatusKind;
  word: string;
  version: string;
  checks: Check[];
  by: string;
  when: string;
};

const TEMPLATES: Template[] = [
  {
    name: "Welcome to Acme, {first_name}",
    journey: "Welcome series",
    status: "info",
    word: "In review",
    version: "v3",
    checks: [
      ["ok", 12],
      ["warn", 2],
    ],
    by: "agent",
    when: "14:26",
  },
  {
    name: "Your first campaign in five minutes",
    journey: "Welcome series",
    status: "info",
    word: "In review",
    version: "v1",
    checks: [["ok", 14]],
    by: "agent",
    when: "14:04",
  },
  {
    name: "What teams send in their first week",
    journey: "Welcome series",
    status: "info",
    word: "In review",
    version: "v1",
    checks: [
      ["ok", 13],
      ["warn", 1],
    ],
    by: "agent",
    when: "14:05",
  },
  {
    name: "Your renewal is in 7 days",
    journey: "Renewal reminders",
    status: "warn",
    word: "Changes requested",
    version: "v4",
    checks: [["fail", 1]],
    by: "Carla Mendes",
    when: "11:05",
  },
  {
    name: "Your plan renews today",
    journey: "Renewal reminders",
    status: "ok",
    word: "Approved",
    version: "v2",
    checks: [["ok", 14]],
    by: "Ana Souza",
    when: "25 Nov",
  },
  {
    name: "What shipped in November",
    journey: "Product updates",
    status: "ok",
    word: "Approved",
    version: "v1",
    checks: [["ok", 14]],
    by: "Carla Mendes",
    when: "20 Nov",
  },
];

const checks = (list: Check[], suffix = false) => (
  <span className="af-status-group">
    {list.map(([kind, count]) => (
      <Status key={kind} status={kind}>
        {suffix ? `${count} ${kind}` : count}
      </Status>
    ))}
  </span>
);

const TEMPLATE_COLUMNS: Column<Template>[] = [
  { id: "name", header: "Template", cell: (t) => t.name },
  {
    id: "journey",
    header: "Journey",
    width: 180,
    cell: (t) => <span className="af-muted">{t.journey}</span>,
  },
  {
    id: "status",
    header: "Status",
    width: 170,
    cell: (t) => <Status status={t.status}>{t.word}</Status>,
  },
  { id: "version", header: "Version", width: 60, mono: true, cell: (t) => t.version },
  { id: "checks", header: "Checks", width: 150, cell: (t) => checks(t.checks) },
  {
    id: "change",
    header: "Last change",
    width: 140,
    cell: (t) => <Author by={t.by} when={t.when} />,
  },
];

export function TemplatesScreen() {
  return (
    <Console view="messaging" page="templates">
      <PageHeader
        title="Templates"
        count={6}
        actions={
          <Button variant="primary">
            <Ico name="plus" />
            New template
          </Button>
        }
      />
      <Toolbar>
        <Search label="Search templates" />
        <FilterChip label="Status" />
        <FilterChip label="Journey" />
        <FilterChip label="Last change by" />
      </Toolbar>
      <DataTable
        label="Templates"
        columns={TEMPLATE_COLUMNS}
        rows={TEMPLATES}
        rowKey={(t) => t.name}
        rowHref={(t) => `#messaging/templates/${t.name}`}
        rowNavigation
        footer={footer(6)}
      />
    </Console>
  );
}

const WAITING = TEMPLATES.slice(0, 3).map((template, index) => ({ ...template, email: index + 1 }));

const REVIEW_COLUMNS: Column<(typeof WAITING)[number]>[] = [
  {
    id: "email",
    header: "Email",
    cell: (t) => t.name,
    detail: (t) => `${t.journey}. Email ${t.email}, version ${t.version.slice(1)}`,
  },
  {
    id: "by",
    header: "By",
    width: 70,
    cell: () => (
      <span className="af-author">
        <Avatar kind="agent" />
      </span>
    ),
  },
  { id: "checks", header: "Checks", width: 170, cell: (t) => checks(t.checks, true) },
  {
    id: "requested",
    header: "Requested",
    width: 150,
    cell: () => (
      <>
        Ana Souza
        <br />
        <span className="af-mono af-muted">14:30</span>
      </>
    ),
  },
  {
    id: "open",
    header: <span className="af-sr">Open</span>,
    width: 100,
    cell: (t) => (
      <Button size="sm" render={<a href={`#messaging/review/${t.name}`} />}>
        Review
      </Button>
    ),
  },
];

export function ReviewScreen() {
  const [show, setShow] = useState("mine");
  const [selected, setSelected] = useState(
    () => new Set(WAITING.slice(0, 2).map((template) => template.name)),
  );
  return (
    <Console view="messaging" page="review">
      <PageHeader
        title="Review"
        count={3}
        actions={
          <Segmented
            label="Show"
            value={show}
            onValueChange={setShow}
            options={[
              { value: "mine", label: "Waiting on me" },
              { value: "all", label: "All" },
            ]}
          />
        }
      />
      <Toolbar>
        <Search label="Search templates" />
        <FilterChip label="Journey" />
        <FilterChip label="Author" />
        <FilterChip label="Checks" />
      </Toolbar>
      <DataTable
        label="Templates waiting for review"
        columns={REVIEW_COLUMNS}
        rows={WAITING}
        rowKey={(t) => t.name}
        rowHref={(t) => `#messaging/review/${t.name}`}
        selection={{ selected, onChange: setSelected, label: (t) => `Select ${t.name}` }}
        rowNavigation
        footer={<span className="af-mono">3 waiting</span>}
      />
      <SelectionBar count={selected.size} fact="No failed checks">
        <Button size="sm" onClick={() => setSelected(new Set())}>
          Clear
        </Button>
        <Button variant="primary" size="sm" disabled={selected.size === 0}>
          <Ico name="check" />
          Approve {selected.size}
        </Button>
      </SelectionBar>
    </Console>
  );
}
