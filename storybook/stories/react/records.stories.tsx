import {
  Attention,
  Avatar,
  Button,
  Card,
  Checklist,
  CodeBlock,
  CopyButton,
  DnsRecord,
  Identity,
  ItemList,
  KeyValue,
  Metric,
  Metrics,
  Panel,
  PanelRow,
  PanelSection,
  Progress,
  Receipt,
  SecretField,
  Sparkline,
  Status,
  Timeline,
} from "@afluem/react";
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
    CopyButton,
    SecretField,
    Metrics,
    Metric,
    Progress,
    Receipt,
    CodeBlock,
    ItemList,
    Attention,
    Checklist,
    Identity,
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
      <Card title="Members">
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
