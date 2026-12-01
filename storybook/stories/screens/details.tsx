import {
  AgeMatrix,
  Button,
  Card,
  type Column,
  DataTable,
  DnsRecord,
  KeyValue,
  Menu,
  Metric,
  Metrics,
  PageHeader,
  Panel,
  PanelSection,
  Progress,
  Receipt,
  type ReceiptLine,
  Segmented,
  ShareBar,
  Status,
  type StatusKind,
  Tabs,
  Timeline,
  Toolbar,
} from "@afluem/react";
import { useState } from "react";
import { Console, Ico, RowMenu } from "./console.tsx";

const dash = <span className="af-muted">-</span>;
const actions = <span className="af-sr">Actions</span>;
const mono = (text: string) => <span className="af-mono">{text}</span>;

const greeting: ReceiptLine[] = [
  { from: "C", text: "connect 203.0.113.26 -> mx1.example.net:25", ms: 31.2 },
  { from: "S", text: "220 mx1.example.net ESMTP", ms: 44.8 },
  { from: "C", text: "EHLO mail.example.com" },
  { from: "S", text: "250 mx1.example.net, 6 extensions", ms: 12.6 },
  { from: "C", text: "STARTTLS" },
  {
    from: "S",
    text: "220 2.0.0 Ready to start TLS",
    ms: 6.1,
    notes: [{ text: "TLS 1.3, certificate trusted, expires 2027-03-14", tone: "ok" }],
  },
  { from: "C", text: "MAIL FROM:<bounce+01JDX4Q8ZK3V@example.com>" },
];

const ATTEMPTS: Record<string, { target: string; lines: ReceiptLine[] }> = {
  "1": {
    target: "mx1.example.net:25",
    lines: [
      ...greeting,
      {
        from: "S",
        text: "421 4.7.0 Too many connections from your IP",
        ms: 9.4,
        notes: [{ text: "deferred, next try in 60s", tone: "warn" }],
      },
    ],
  },
  "2": {
    target: "mx1.example.net:25",
    lines: [
      ...greeting,
      {
        from: "S",
        text: "421 4.7.0 Too many connections from your IP",
        ms: 8.7,
        notes: [{ text: "deferred, next try in 120s", tone: "warn" }],
      },
    ],
  },
  "3": {
    target: "mx2.example.net:25",
    lines: [
      ...greeting.map((line) => ({ ...line, text: line.text.replace("mx1.", "mx2.") })),
      {
        from: "S",
        text: "421 4.7.0 Too many connections from your IP",
        ms: 10.2,
        notes: [{ text: "deferred, next try at 14:33:52", tone: "warn" }],
      },
    ],
  },
};

export function MessageScreen() {
  const [attempt, setAttempt] = useState("3");
  const session = ATTEMPTS[attempt];
  return (
    <Console view="infrastructure" page="messages">
      <PageHeader
        crumbs="Messages"
        title="ops@example.net"
        actions={
          <>
            <span className="af-mono af-muted">2 of 18,402</span>
            <Button iconOnly aria-label="Previous message">
              <Ico name="chevronup" />
            </Button>
            <Button iconOnly aria-label="Next message">
              <Ico name="down" />
            </Button>
            <Button>
              <Ico name="refresh" />
              Retry now
            </Button>
          </>
        }
      />
      <Tabs
        label="Message"
        current="timeline"
        tabs={[
          { id: "timeline", label: "Timeline", href: "#infrastructure/messages/ops/timeline" },
          { id: "headers", label: "Headers", href: "#infrastructure/messages/ops/headers" },
          { id: "raw", label: "Raw", href: "#infrastructure/messages/ops/raw" },
        ]}
      />
      <div className="af-split af-split--narrow">
        <div className="af-stack af-stack--loose">
          <Card
            className="af-paper"
            title="Invoice 2026-1184"
            aside={
              <Status status="warn" icon={<Ico name="clock" size={14} />}>
                Deferred
              </Status>
            }
          >
            <Timeline
              items={[
                {
                  id: "accepted",
                  status: "ok",
                  title: "Accepted from API",
                  detail: (
                    <>
                      Key {mono("prod-billing")}, message id {mono("01JDX4Q8ZK3V")}
                    </>
                  ),
                  time: "14:28:40.118",
                },
                {
                  id: "queued",
                  status: "waiting",
                  title: "Queued for example.net",
                  detail: "Pool default, IP 203.0.113.26",
                  time: "14:28:40.121",
                },
                {
                  id: "attempt-1",
                  status: "warn",
                  title: "Attempt 1: 421 4.7.0",
                  detail:
                    "mx1.example.net said: Too many connections from your IP. Next try in 60s.",
                  time: "14:28:41.502",
                },
                {
                  id: "attempt-2",
                  status: "warn",
                  title: "Attempt 2: 421 4.7.0",
                  detail: "Same reply. Next try in 120s.",
                  time: "14:29:42.030",
                },
                {
                  id: "attempt-3",
                  status: "warn",
                  title: "Attempt 3: 421 4.7.0",
                  detail: "Same reply. Next try at 14:33:52.",
                  time: "14:30:52.411",
                },
              ]}
            />
          </Card>
          <section className="af-stack" aria-labelledby="session-heading">
            <Toolbar
              end={
                <Segmented
                  label="Attempt"
                  value={attempt}
                  onValueChange={setAttempt}
                  options={[
                    { value: "1", label: "1" },
                    { value: "2", label: "2" },
                    { value: "3", label: "3" },
                  ]}
                />
              }
            >
              <h2 id="session-heading">Session</h2>
            </Toolbar>
            {session ? (
              <Receipt title={`Attempt ${attempt}`} target={session.target} lines={session.lines} />
            ) : null}
          </section>
        </div>
        <Panel label="Message facts">
          <PanelSection title="Message">
            <KeyValue
              wide
              items={[
                { label: "Id", value: "01JDX4Q8ZK3V", mono: true },
                { label: "From", value: "billing@example.com" },
                { label: "To", value: "ops@example.net" },
                { label: "Size", value: "42 KB", mono: true },
                {
                  label: "Source",
                  value: (
                    <>
                      <a className="af-link af-mono" href="#settings/api-keys">
                        prod-billing
                      </a>
                      , API key
                    </>
                  ),
                },
              ]}
            />
          </PanelSection>
          <PanelSection title="Delivery">
            <KeyValue
              wide
              items={[
                { label: "MX", value: "mx1.example.net", mono: true },
                { label: "IP", value: "203.0.113.26", mono: true },
                { label: "TLS", value: "TLS 1.3", mono: true },
                { label: "DKIM", value: "d=example.com", mono: true },
                { label: "Next try", value: "14:33:52", mono: true },
                { label: "Gives up", value: "2026-12-02 14:28", mono: true },
              ]}
            />
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}

const DNS_CHECK: ReceiptLine[] = [
  { from: "C", text: "TXT mail.example.com" },
  {
    from: "S",
    text: '"v=spf1 ip4:203.0.113.24/30 -all"',
    ms: 12.4,
    notes: [{ text: "SPF matches", tone: "ok" }],
  },
  { from: "C", text: "TXT af1._domainkey.mail.example.com" },
  {
    from: "S",
    text: '"v=DKIM1; k=ed25519; p=11qYAYKx..."',
    ms: 14.1,
    notes: [{ text: "DKIM matches", tone: "ok" }],
  },
  { from: "C", text: "TXT _dmarc.mail.example.com" },
  { from: "S", text: "NXDOMAIN", ms: 22.8, notes: [{ text: "DMARC missing", tone: "warn" }] },
  { from: "C", text: "CNAME bounce.mail.example.com" },
  {
    from: "S",
    text: "bounce.example.net",
    ms: 13.0,
    notes: [{ text: "expected mail.example.com", tone: "fail" }],
  },
  { from: "C", text: "MX mail.example.com" },
  { from: "S", text: "10 mail.example.com", ms: 11.6, notes: [{ text: "MX matches", tone: "ok" }] },
];

export function DomainScreen() {
  const [checking, setChecking] = useState(false);
  const [checked, setChecked] = useState("14:30");
  const check = () => {
    setChecking(true);
    window.setTimeout(() => {
      setChecking(false);
      setChecked("14:32");
    }, 600);
  };
  return (
    <Console view="infrastructure" page="domains">
      <PageHeader
        crumbs="Domains"
        title="mail.example.com"
        mono
        actions={
          <>
            <span className="af-mono af-muted">Checked {checked} UTC</span>
            <Button variant="primary" loading={checking} onClick={check}>
              <Ico name="refresh" />
              Check DNS now
            </Button>
          </>
        }
      />
      <Tabs
        label="Domain"
        current="records"
        tabs={[
          {
            id: "records",
            label: "Records",
            href: "#infrastructure/domains/mail/records",
            count: 2,
          },
          { id: "messages", label: "Messages", href: "#infrastructure/domains/mail/messages" },
          { id: "settings", label: "Settings", href: "#infrastructure/domains/mail/settings" },
        ]}
      />
      <Card>
        <DnsRecord
          name="SPF"
          host="TXT @"
          expected="v=spf1 include:_spf.mail.example.com -all"
          status="ok"
          word="Verified"
        />
        <DnsRecord
          name="DKIM"
          host="TXT af1._domainkey"
          expected="v=DKIM1; k=ed25519; p=11qYAYKxCrfVS/7TyWQHOg7hcvPapiMlrwIaaPcHURo="
          status="ok"
          word="Verified"
        />
        <DnsRecord
          name="DMARC"
          host="TXT _dmarc"
          expected="v=DMARC1; p=quarantine; rua=mailto:dmarc@mail.example.com"
          found="No record"
          status="warn"
          word="Missing"
        />
        <DnsRecord
          name="Return-Path"
          host="CNAME bounce"
          expected="mail.example.com"
          found="bounce.example.net"
          status="fail"
          word="Mismatch"
        />
        <DnsRecord
          name="MX"
          host="MX @"
          expected="10 mail.example.com"
          status="ok"
          word="Verified"
        />
        <DnsRecord
          name="Tracking"
          host="CNAME click"
          expected="track.mail.example.com"
          status="ok"
          word="Verified"
        />
      </Card>
      <section className="af-stack" aria-labelledby="check-heading">
        <Toolbar>
          <h2 id="check-heading">Last check</h2>
        </Toolbar>
        <Receipt title="DNS check" target="resolver 192.0.2.53:53" lines={DNS_CHECK} />
      </section>
    </Console>
  );
}

type Queue = {
  destination: string;
  queued: number;
  reply: string | null;
  reason: string | null;
  oldest: string | null;
  next: string | null;
};

const QUEUES: Queue[] = [
  {
    destination: "example.net",
    queued: 142,
    reply: "421 4.7.0",
    reason: "Rate limited by receiver",
    oldest: "4m",
    next: "14:33",
  },
  {
    destination: "example.org",
    queued: 52,
    reply: "451 4.7.1",
    reason: "Greylisted",
    oldest: "6m",
    next: "14:32",
  },
  {
    destination: "partner.example",
    queued: 20,
    reply: null,
    reason: "Connection timed out after 30s",
    oldest: "18m",
    next: "14:35",
  },
  { destination: "example.com", queued: 0, reply: null, reason: null, oldest: null, next: null },
];

const QUEUE_COLUMNS: Column<Queue>[] = [
  { id: "destination", header: "Destination", width: 200, mono: true, cell: (q) => q.destination },
  { id: "queued", header: "Queued", width: 90, align: "end", mono: true, cell: (q) => q.queued },
  {
    id: "reply",
    header: "Last reply",
    width: 120,
    mono: true,
    cell: (q) => q.reply ?? dash,
  },
  { id: "reason", header: "Reason", cell: (q) => q.reason ?? dash },
  {
    id: "oldest",
    header: "Oldest",
    width: 90,
    align: "end",
    mono: true,
    cell: (q) => q.oldest ?? dash,
  },
  {
    id: "next",
    header: "Next try",
    width: 100,
    align: "end",
    mono: true,
    cell: (q) => q.next ?? dash,
  },
  {
    id: "actions",
    header: actions,
    width: 52,
    cell: (q) => (
      <RowMenu name={q.destination}>
        <Menu.Item>Retry now</Menu.Item>
        <Menu.Item>Pause this destination</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="danger">Return queued mail</Menu.Item>
      </RowMenu>
    ),
  },
];

type Limit = { provider: string; rate: number; limit: number };

const LIMITS: Limit[] = [
  { provider: "Microsoft 365", rate: 38, limit: 40 },
  { provider: "Gmail", rate: 22, limit: 120 },
  { provider: "Yahoo", rate: 6, limit: 60 },
];

const LIMIT_COLUMNS: Column<Limit>[] = [
  { id: "provider", header: "Provider", width: 180, cell: (l) => l.provider },
  {
    id: "rate",
    header: "Rate",
    cell: (l) => (
      <ShareBar value={l.rate / l.limit} tone={l.rate / l.limit > 0.85 ? "warn" : "neutral"}>
        {`${Math.round((l.rate / l.limit) * 100)}%`}
      </ShareBar>
    ),
  },
  { id: "now", header: "Per minute", width: 110, align: "end", mono: true, cell: (l) => l.rate },
  { id: "limit", header: "Limit", width: 90, align: "end", mono: true, cell: (l) => l.limit },
];

export function QueuesScreen() {
  return (
    <Console view="infrastructure" page="queues">
      <PageHeader
        crumbs="Infrastructure"
        title="Queues"
        actions={
          <>
            <Button>
              <Ico name="pause" />
              Pause sending
            </Button>
            <Button variant="primary">
              <Ico name="refresh" />
              Retry all now
            </Button>
          </>
        }
      />
      <Metrics>
        <Metric icon={<Ico name="layers" />} label="Queued" value="214" detail="3 destinations" />
        <Metric
          icon={<Ico name="clock" />}
          label="Oldest"
          value="18"
          unit="m"
          detail="partner.example"
        />
        <Metric
          icon={<Ico name="refresh" />}
          label="Next retry"
          value="14:32"
          detail="example.org, 52"
        />
        <Metric
          icon={<Ico name="fail" />}
          label="Gives up after"
          value="3"
          unit="d"
          detail="then returns 4.4.7"
        />
      </Metrics>
      <Card title="Age by provider" aside={<p>Now</p>}>
        <AgeMatrix
          label="Messages in queue by provider and age"
          rowHeader="Provider"
          columns={["5m", "10m", "20m", "40m", "80m", "160m", "320m", "640m+"]}
          rows={[
            { id: "m365", label: "Microsoft 365", values: [14, 11, 16, 21, 18, 9, 0, 0] },
            { id: "gmail", label: "Gmail", values: [6, 2, 1, 0, 0, 0, 0, 0] },
            { id: "other", label: "Other", values: [5, 3, 2, 3, 2, 1, 2, 1] },
          ]}
          total
        />
      </Card>
      <Card title="Rate against provider limit" aside={<p>Per minute</p>}>
        <DataTable
          bare
          label="Sending rate against provider limit"
          columns={LIMIT_COLUMNS}
          rows={LIMITS}
          rowKey={(l) => l.provider}
        />
      </Card>
      <DataTable
        label="Queues by destination"
        columns={QUEUE_COLUMNS}
        rows={QUEUES}
        rowKey={(q) => q.destination}
        rowHref={(q) => `#infrastructure/queues/${q.destination}`}
        rowNavigation
      />
    </Console>
  );
}

type Ip = {
  address: string;
  pool: string;
  ptr: string | null;
  status: StatusKind;
  word: string;
  sent: string;
  deferred: string;
};

const IPS: Ip[] = [
  {
    address: "203.0.113.25",
    pool: "default",
    ptr: null,
    status: "warn",
    word: "No PTR",
    sent: "9,820",
    deferred: "5.0%",
  },
  {
    address: "203.0.113.26",
    pool: "default",
    ptr: "mail2.example.com",
    status: "ok",
    word: "Ok",
    sent: "7,312",
    deferred: "0.4%",
  },
  {
    address: "203.0.113.27",
    pool: "journeys",
    ptr: "mail3.example.com",
    status: "info",
    word: "Warming",
    sent: "1,270",
    deferred: "0.9%",
  },
];

const IP_COLUMNS: Column<Ip>[] = [
  { id: "address", header: "IP", width: 180, mono: true, cell: (ip) => ip.address },
  { id: "pool", header: "Pool", width: 120, mono: true, cell: (ip) => ip.pool },
  { id: "ptr", header: "PTR", width: 220, mono: true, cell: (ip) => ip.ptr ?? dash },
  { id: "status", header: "Status", cell: (ip) => <Status status={ip.status}>{ip.word}</Status> },
  { id: "sent", header: "Sent, 24h", width: 110, align: "end", mono: true, cell: (ip) => ip.sent },
  {
    id: "deferred",
    header: "Deferred",
    width: 120,
    align: "end",
    mono: true,
    cell: (ip) => ip.deferred,
  },
  {
    id: "actions",
    header: actions,
    width: 52,
    cell: (ip) => (
      <RowMenu name={ip.address}>
        <Menu.Item>Move to another pool</Menu.Item>
        <Menu.Item>Check PTR now</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="danger">Remove IP</Menu.Item>
      </RowMenu>
    ),
  },
];

export function IpsAndPoolsScreen() {
  return (
    <Console view="infrastructure" page="ips-and-pools">
      <PageHeader
        crumbs="Infrastructure"
        title="IPs and pools"
        actions={
          <>
            <Button>
              <Ico name="plus" />
              Add pool
            </Button>
            <Button variant="primary">
              <Ico name="plus" />
              Add IP
            </Button>
          </>
        }
      />
      <div className="af-columns">
        <Card
          title="default"
          mono
          aside={<span className="af-muted af-text-caption">2 IPs, API and SMTP</span>}
          padded
        >
          <KeyValue
            wide
            items={[
              { label: "Sent, 24h", value: "17,132", mono: true },
              { label: "Limit", value: "None", mono: true },
            ]}
          />
        </Card>
        <Card
          title="journeys"
          mono
          aside={<Status status="info">Warming, day 9 of 30</Status>}
          padded
        >
          <Progress label="Warm-up" value={9} max={30} />
          <KeyValue
            wide
            items={[
              { label: "Sent, 24h", value: "1,270 of 1,500", mono: true },
              { label: "Tomorrow", value: "2,000", mono: true },
            ]}
          />
        </Card>
      </div>
      <DataTable
        label="IPs"
        columns={IP_COLUMNS}
        rows={IPS}
        rowKey={(ip) => ip.address}
        rowHref={(ip) => `#infrastructure/ips-and-pools/${ip.address}`}
        rowNavigation
      />
    </Console>
  );
}
