import {
  Attention,
  Avatar,
  Button,
  Card,
  Checklist,
  CodeBlock,
  CopyButton,
  CopyValue,
  Delta,
  DisclosureList,
  DnsRecord,
  Identity,
  ItemList,
  KeyValue,
  Metric,
  MetricHero,
  Metrics,
  MetricTabs,
  Panel,
  PanelRow,
  PanelSection,
  Progress,
  Receipt,
  ReplySample,
  SecretField,
  Sparkline,
  Status,
  Timeline,
  TimeSeriesChart,
  Timestamp,
} from "@afluem/react";
import { useState } from "react";
import { Ico } from "../screens/console.tsx";

export default {
  title: "React/Records",
  component: Timeline,
  subcomponents: {
    Panel,
    PanelSection,
    PanelRow,
    KeyValue,
    DnsRecord,
    DisclosureList,
    CopyButton,
    SecretField,
    Metrics,
    Metric,
    MetricTabs,
    MetricHero,
    Progress,
    Receipt,
    ReplySample,
    CodeBlock,
    ItemList,
    Attention,
    Checklist,
    Identity,
    CopyValue,
    Timestamp,
  },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "What a detail page shows about one record: its history, its facts at the side, the numbers it is about, and what needs someone. Every status here is said in words as well as in color.",
      },
    },
  },
};

export const History = {
  args: {
    items: [
      { id: "1", status: "ok", title: "Accepted from API", time: "14:28:40.118" },
      {
        id: "2",
        status: "waiting",
        title: "Queued for example.net",
        detail: "Pool default, IP 203.0.113.26",
        time: "14:28:40.121",
      },
      {
        id: "3",
        status: "warn",
        title: "Attempt 1: 421 4.7.0",
        detail: "mx1.example.net said: Too many connections from your IP. Next try in 60s.",
        time: "14:28:41.502",
      },
      { id: "4", status: "pending", title: "Delivered" },
    ],
  },
  render: (args: Parameters<typeof Timeline>[0]) => (
    <div className="af-narrow">
      <Card title="Invoice 2026-1184" aside={<Status status="warn">Deferred</Status>}>
        <Timeline {...args} />
      </Card>
    </div>
  ),
};

export const Session = {
  parameters: {
    docs: {
      description: {
        story:
          "One SMTP session as a receipt: what was sent, what came back, a timing per step and the total. A detail page shows the receipt of each delivery attempt; a stage that never ran is absent.",
      },
    },
  },
  render: () => (
    <Receipt
      title="Attempt 1"
      target="mx1.example.net:25"
      lines={[
        { from: "C", text: "connect 203.0.113.26 -> mx1.example.net:25", ms: 31.2 },
        { from: "S", text: "220 mx1.example.net ESMTP", ms: 44.8 },
        { from: "C", text: "EHLO mail.example.com" },
        { from: "S", text: "250 mx1.example.net, 6 extensions", ms: 12.6 },
        { from: "C", text: "MAIL FROM:<bounce@example.com>" },
        {
          from: "S",
          text: "421 4.7.0 Too many connections from your IP",
          ms: 9.4,
          notes: [{ text: "deferred, next try in 60s", tone: "warn" }],
        },
      ]}
    />
  ),
};

export const Code = {
  parameters: {
    docs: {
      description: {
        story:
          "Machine text as it was sent or received, on the tray, named by its caption line, with a copy button that copies it exactly.",
      },
    },
  },
  render: () => (
    <CodeBlock
      title="Response, 503 in 1,204 ms"
      code={
        "HTTP/1.1 503 Service Unavailable\nContent-Type: text/html\nRetry-After: 120\n\n<html><body>upstream unavailable</body></html>"
      }
    />
  ),
};

export const Facts = {
  render: () => (
    <div className="af-narrow">
      <Panel label="Webhook settings">
        <PanelSection title="Endpoint">
          <PanelRow label="Status">
            <Status status="ok">Enabled</Status>
          </PanelRow>
          <PanelRow label="Events" note="Every message event">
            <span className="af-mono">message.*</span>
          </PanelRow>
        </PanelSection>
        <PanelSection title="Signing secret">
          <SecretField
            label="signing secret"
            preview="whsec_••••••••••••••••3kQe"
            reveal={() => "whsec_8Jd2Lq0ZpT7mVx4Rk1Nb6Hc3kQe"}
          />
        </PanelSection>
        <PanelSection title="Message">
          <KeyValue
            wide
            items={[
              { label: "Id", value: "01JDX4Q8ZK3V", mono: true },
              { label: "From", value: "billing@example.com", mono: true },
              { label: "Size", value: "42 KB", mono: true },
            ]}
          />
        </PanelSection>
        <PanelSection title="Who shaped it">
          <Timeline
            flush
            items={[
              {
                id: "1",
                lead: <Avatar kind="person" name="Tiago Ferraz" />,
                title: "Approved and started it",
                time: "15:10",
              },
              {
                id: "2",
                lead: <Avatar kind="agent" />,
                title: "Drafted the journey",
                detail: "7 steps",
                time: "14:03",
              },
            ]}
          />
        </PanelSection>
      </Panel>
    </div>
  ),
};

export const DnsRecords = {
  parameters: {
    docs: {
      description: {
        story:
          "What DNS returned shows only when it differs from what to publish, marked as wrong.",
      },
    },
  },
  render: () => (
    <Card>
      <DnsRecord
        name="SPF"
        host="TXT @"
        expected="v=spf1 ip4:203.0.113.24/30 -all"
        status="ok"
        word="Verified"
      />
      <DnsRecord
        name="Return-Path"
        host="CNAME bounce"
        expected="mail.example.com"
        found="bounce.example.net"
        status="fail"
        word="Mismatch"
      />
    </Card>
  ),
};

export const Numbers = {
  render: () => (
    <div className="af-stack">
      <Metrics>
        <Metric
          icon={<Ico name="send" />}
          label="Sent"
          value="18,402"
          detail="+6.2%"
          tone="ok"
          spark={<Sparkline values={[6, 14, 16, 13, 20, 18, 12, 12, 4, 5, 5, 0, 3, 8, 9, 14]} />}
        />
        <Metric
          icon={<Ico name="clock" />}
          label="Oldest"
          value="18"
          unit="m"
          detail="partner.example"
        />
        <Metric
          href="#messages"
          icon={<Ico name="fail" />}
          label="Returned"
          value="0.6"
          unit="%"
          detail="+0.2 pt"
          tone="fail"
        />
      </Metrics>
      <div className="af-narrow">
        <Progress label="Warm-up" value={9} max={30} />
      </div>
    </div>
  ),
};

function MetricChoiceStory() {
  const [shown, setShown] = useState("delivered_rate");
  const tiles = [
    { id: "sent", label: "Sent", value: "524,561", detail: <Delta value={8.7} unit="%" quiet /> },
    {
      id: "delivered_rate",
      label: "Delivered rate",
      value: "98.4",
      unit: "%",
      detail: <Delta value={-0.3} unit="pt" better="up" quiet />,
    },
    {
      id: "returned_rate",
      label: "Returned rate",
      value: "0.6",
      unit: "%",
      detail: <Delta value={0} unit="pt" better="down" quiet />,
    },
    {
      id: "latency_p50",
      label: "Time to deliver, p50",
      value: "1.8",
      unit: "s",
      detail: <Delta value={-10} unit="%" better="down" quiet />,
    },
    {
      id: "latency_p95",
      label: "Time to deliver, p95",
      value: "14",
      unit: "s",
      detail: <Delta value={27} unit="%" better="down" quiet />,
    },
  ];
  return (
    <Metrics columns={tiles.length}>
      {tiles.map((t) => (
        <Metric
          key={t.id}
          label={t.label}
          value={t.value}
          unit={t.unit}
          detail={t.detail}
          selected={shown === t.id}
          onSelect={() => setShown(t.id)}
        />
      ))}
    </Metrics>
  );
}

export const MetricChoice = {
  parameters: {
    docs: {
      description: {
        story:
          "The metrics of a report as buttons over its chart: the one the chart shows is pressed, with the airmail rule under it. The row takes one to six columns.",
      },
    },
  },
  render: () => <MetricChoiceStory />,
};

export const ListsInCards = {
  render: () => (
    <div className="af-columns">
      <Card title="Needs attention" aside={<span className="af-count">2</span>}>
        <Attention
          items={[
            {
              id: "1",
              tone: "fail",
              title: "Return-Path CNAME does not match",
              detail: "Bounces will not reach this instance.",
              action: <Button size="sm">Fix</Button>,
            },
            {
              id: "2",
              tone: "warn",
              title: "203.0.113.25 has no matching PTR",
              detail: "Some receivers defer on this.",
              action: <Button size="sm">Details</Button>,
            },
          ]}
        />
      </Card>
      <Card title="People and agents">
        <ItemList
          items={[
            {
              id: "1",
              title: <Identity name="Ana Souza" detail="ana@acme.example" />,
              end: <span className="af-muted">Admin</span>,
            },
            {
              id: "2",
              title: <Identity name="Carla Mendes" detail="carla@acme.example" />,
              end: <span className="af-muted">Member</span>,
            },
            {
              id: "3",
              title: (
                <Identity
                  kind="agent"
                  name="Claude Code, Ana Souza"
                  detail="MCP, connected 2026-11-12"
                />
              ),
              end: <span className="af-muted">Agent</span>,
            },
          ]}
        />
      </Card>
    </div>
  ),
};

export const Checks = {
  parameters: {
    docs: {
      description: {
        story: "The count on top is computed from the checks. A failed check blocks approval.",
      },
    },
  },
  render: () => (
    <div className="af-narrow">
      <Checklist
        label="Validation"
        meta="Version 3, 14:31"
        action={
          <Button size="sm">
            <Ico name="refresh" />
            Run again
          </Button>
        }
        groups={[
          {
            id: "content",
            title: "Content",
            checks: [
              {
                id: "subject",
                status: "ok",
                title: "Subject fits the inbox",
                detail: "Shown whole on mobile at 29 characters.",
                value: "29",
              },
              {
                id: "fallback",
                status: "warn",
                title: "{first_name} is empty for 41 contacts",
                detail: 'They would read "Welcome, ." Set a fallback such as "there".',
                value: "41",
                action: <Button size="sm">Set fallback</Button>,
              },
            ],
          },
          {
            id: "links",
            title: "Links",
            checks: [
              {
                id: "broken",
                status: "fail",
                title: "1 link returns 404",
                detail: "https://example.com/pricing-old",
                value: "404",
              },
            ],
          },
        ]}
      />
    </div>
  ),
};

export const MetricPages = {
  parameters: {
    docs: {
      description: {
        story:
          "The four Overview metrics as the switch between their pages, the open one marked. Each keeps the range and the filters of the page.",
      },
    },
  },
  render: () => (
    <MetricTabs label="Metric">
      <Metric href="#sent" icon={<Ico name="send" />} label="Sent" value="13,756" detail="-1.7%" />
      <Metric
        href="#delivered"
        current
        icon={<Ico name="ok" />}
        label="Delivered"
        value="98.5"
        unit="%"
        detail="-0.3 pt"
        tone="fail"
      />
      <Metric
        href="#deferred"
        icon={<Ico name="clock" />}
        label="Deferred"
        value="0.9"
        unit="%"
        detail="124 in queue"
      />
      <Metric
        href="#returned"
        icon={<Ico name="fail" />}
        label="Returned"
        value="0.6"
        unit="%"
        detail="0.0 pt"
      />
    </MetricTabs>
  ),
};

export const Replies = {
  render: () => (
    <div className="af-narrow af-stack">
      <ReplySample
        cause="Rate limited by receiver"
        code="421 4.7.28"
        text="421 4.7.28 Server busy, try again later from [203.0.113.25] for <recipient>"
        meta="312 times, last at 14:31"
      />
      <ReplySample
        cause="No route to the receiver"
        code="no reply"
        text="connect timed out after 10s on port 25 to mx.example.net"
        meta="27 times, last at 13:58"
      />
    </div>
  ),
};

export const MetricTop = {
  render: () => (
    <MetricHero
      label="Returned"
      value="0.6"
      unit="%"
      change={
        <>
          <Delta value={0.1} unit="pt" better="down" />
          from 0.5%
        </>
      }
      count="82 of 13,756"
      facts={[
        { label: "Recipient does not exist", value: "55" },
        { label: "Policy and authentication", value: "16" },
      ]}
    >
      <TimeSeriesChart
        label="Returned rate per 6 hours, last 7 days, 0.6%"
        buckets={["11-24", "", "", "", "11-25", "", "", "", "11-26", "", "", ""]}
        series={[
          {
            id: "now",
            label: "Returned",
            tone: "fail",
            values: [0.5, 0.6, 0.5, 0.4, 0.6, 0.7, 0.5, 0.6, 0.6, 0.7, 0.6, 0.6],
          },
        ]}
        format={(v) => `${v.toFixed(1)}%`}
        references={[{ value: 2, label: "2%", tone: "warn" }]}
      />
    </MetricHero>
  ),
};

export const Disclosures = {
  parameters: {
    docs: {
      description: {
        story:
          "Parts of a record that open in place: each with its name, what it does and its state. The ones that need action open at first; the rest open on a click.",
      },
    },
  },
  render: () => (
    <DisclosureList
      items={[
        {
          id: "spf",
          title: "SPF",
          detail: "Lists the servers allowed to send for the domain",
          end: <Status status="ok">Verified</Status>,
          children: (
            <KeyValue
              items={[
                { label: "Type", value: "TXT", mono: true },
                { label: "Host", value: "@", mono: true },
                { label: "Value", value: "v=spf1 include:_spf.mail.example.com -all", mono: true },
              ]}
            />
          ),
        },
        {
          id: "return_path",
          title: "Return-Path",
          detail: "Where receivers send bounces",
          end: <Status status="fail">Mismatch</Status>,
          defaultOpen: true,
          children: (
            <KeyValue
              items={[
                { label: "Type", value: "CNAME", mono: true },
                { label: "Host", value: "bounce", mono: true },
                { label: "Value", value: "mail.example.com", mono: true },
                { label: "Found", value: "bounce.example.net", mono: true },
              ]}
            />
          ),
        },
      ]}
    />
  ),
};

export const CopyAndTime = {
  parameters: {
    docs: {
      description: {
        story:
          "A value a person pastes elsewhere copies itself on click: `copy` on a `KeyValue` item, or `CopyValue` alone. A time prints in UTC and tells, on hover and focus, the full UTC date, the reader's local time and how long ago it was.",
      },
    },
  },
  render: () => (
    <Card title="Message" padded>
      <KeyValue
        wide
        items={[
          { label: "Id", value: "msg_7K2D9Q4MB", mono: true, copy: true },
          { label: "MX", value: "mx1.example.org:25", mono: true, copy: true },
          {
            label: "Accepted",
            value: (
              <Timestamp value="2026-12-04T21:16:47Z" now={Date.parse("2026-12-04T22:00:00Z")} />
            ),
            mono: true,
          },
          { label: "Size", value: "42 KB", mono: true },
        ]}
      />
      <p>
        Return-Path: <CopyValue mono>rp.mail.example.com</CopyValue>
      </p>
    </Card>
  ),
};
