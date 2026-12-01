import {
  Attention,
  BarChart,
  type BarSeries,
  Button,
  Card,
  type Column,
  DataTable,
  FilterChip,
  Legend,
  LoadMore,
  Metric,
  Metrics,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  Refreshing,
  SecretField,
  Segmented,
  Sparkline,
  Status,
  type StatusKind,
  Toolbar,
} from "@afluem/react";
import { useEffect, useState } from "react";
import { Console, Ico } from "./console.tsx";
import { ACCOUNT, REGION_HEALTH, REGIONS } from "./providers.tsx";
import { SendTestButton, SendTestDialog, type SendTestPhase } from "./send-test.tsx";

const SERIES: BarSeries[] = [
  { id: "delivered", label: "Delivered", tone: "neutral" },
  { id: "deferred", label: "Deferred", tone: "warn" },
  { id: "returned", label: "Returned", tone: "fail" },
];

const HOURS = [
  [165, 4, 4],
  [176, 4, 4],
  [273, 5, 4],
  [200, 4, 4],
  [335, 6, 4],
  [315, 4, 4],
  [375, 9, 4],
  [571, 13, 4],
  [629, 7, 6],
  [710, 13, 5],
  [774, 6, 4],
  [925, 25, 9],
  [920, 22, 8],
  [925, 15, 5],
  [920, 20, 6],
  [860, 16, 4],
  [870, 13, 4],
  [736, 21, 6],
  [657, 19, 4],
  [658, 8, 5],
  [601, 7, 5],
  [422, 7, 4],
  [305, 8, 4],
  [231, 4, 4],
].map((values, hour) => ({
  label: `${String(hour).padStart(2, "0")}:00`,
  title: `Nov 30, ${String(hour).padStart(2, "0")}:00`,
  values,
}));

const TREND = {
  sent: [5.7, 13.5, 16, 13, 20, 18.1, 12.4, 12, 4.3, 5.4, 5, 0, 2.9, 8.4, 8.6, 14.4],
  delivered: [4.8, 9.9, 12.7, 12.8, 20, 17.5, 7.9, 10.6, 5.6, 2.5, 3, 0, 4.5, 5.3, 10.5, 11.3],
  deferred: [5.6, 15.5, 18.2, 13.4, 20, 17.2, 12.7, 10.3, 0.5, 1.5, 3, 2.6, 0, 3.8, 5.5, 9],
  returned: [8.3, 13.8, 16, 14.9, 20, 17.2, 10.7, 11.3, 6, 3.1, 5.3, 0, 6, 4.7, 10.3, 15.7],
};

type Source = { name: string; kind: string; sent: string; delivered: string; returned: string };

const SOURCES: Source[] = [
  { name: "prod-billing", kind: "API key", sent: "14,120", delivered: "98.1%", returned: "0.4%" },
  { name: "Welcome series", kind: "Journey", sent: "1,225", delivered: "97.9%", returned: "1.0%" },
  {
    name: "Renewal reminders",
    kind: "Journey",
    sent: "1,087",
    delivered: "98.6%",
    returned: "0.3%",
  },
  {
    name: "smtp-relay-01",
    kind: "SMTP credential",
    sent: "1,970",
    delivered: "96.2%",
    returned: "1.9%",
  },
];

const SOURCE_COLUMNS: Column<Source>[] = [
  {
    id: "name",
    header: "Source",
    cell: (s) => (s.kind === "Journey" ? s.name : <span className="af-mono">{s.name}</span>),
  },
  {
    id: "kind",
    header: "Kind",
    width: 130,
    mono: true,
    cell: (s) => <span className="af-muted">{s.kind}</span>,
  },
  { id: "sent", header: "Sent", width: 84, align: "end", mono: true, cell: (s) => s.sent },
  {
    id: "delivered",
    header: "Delivered",
    width: 84,
    align: "end",
    mono: true,
    cell: (s) => s.delivered,
  },
  {
    id: "returned",
    header: "Returned",
    width: 84,
    align: "end",
    mono: true,
    cell: (s) => s.returned,
  },
];

type Reply = { code: string; meaning: string; count: string };

const REPLIES: Reply[] = [
  { code: "250 2.0.0", meaning: "Accepted", count: "17,996" },
  { code: "451 4.7.1", meaning: "Greylisted", count: "212" },
  { code: "421 4.7.0", meaning: "Rate limited by receiver", count: "83" },
  { code: "550 5.1.1", meaning: "Mailbox does not exist", count: "96" },
  { code: "554 5.7.1", meaning: "Rejected by policy", count: "15" },
];

const REPLY_COLUMNS: Column<Reply>[] = [
  {
    id: "code",
    header: "Reply",
    width: 110,
    mono: true,
    cell: (r) => r.code,
  },
  { id: "meaning", header: "Meaning", cell: (r) => r.meaning },
  {
    id: "count",
    header: "Count",
    width: 90,
    align: "end",
    mono: true,
    cell: (r) => <span className="af-muted">{r.count}</span>,
  },
];

export function OverviewScreen({
  test,
  refreshing: held,
}: {
  test?: SendTestPhase;
  refreshing?: boolean;
} = {}) {
  const [range, setRange] = useState("24h");
  const [refreshing, setRefreshing] = useState(held ?? false);
  useEffect(() => {
    if (!refreshing || held) return;
    const done = setTimeout(() => setRefreshing(false), 1800);
    return () => clearTimeout(done);
  }, [refreshing, held]);
  const [testOpen, setTestOpen] = useState(test !== undefined);
  const [phase, setPhase] = useState<SendTestPhase>(test ?? "form");
  return (
    <Console view="infrastructure" page="overview">
      <PageHeader
        crumbs="Infrastructure"
        title="Overview"
        description="Last 24 hours, all domains, times in UTC."
        actions={
          <>
            <Segmented
              label="Range"
              value={range}
              onValueChange={setRange}
              options={["1h", "24h", "7d"].map((value) => ({ value, label: value }))}
            />
            <Button onClick={() => setRefreshing(true)}>
              <Ico name="refresh" />
              Refresh
            </Button>
            <SendTestButton onOpen={() => setTestOpen(true)} />
          </>
        }
      />
      <SendTestDialog
        open={testOpen}
        onOpenChange={setTestOpen}
        phase={phase}
        onPhaseChange={setPhase}
      />
      <Refreshing busy={refreshing} label="Refreshing overview">
        <Metrics>
          <Metric
            href="#infrastructure/metrics/sent"
            icon={<Ico name="send" />}
            label="Sent"
            value="18,402"
            detail="+6.2%"
            tone="ok"
            spark={<Sparkline values={TREND.sent} />}
          />
          <Metric
            href="#infrastructure/metrics/delivered"
            icon={<Ico name="ok" />}
            label="Delivered"
            value="97.8"
            unit="%"
            detail="+0.4 pt"
            tone="ok"
            spark={<Sparkline values={TREND.delivered} tone="ok" />}
          />
          <Metric
            href="#infrastructure/metrics/deferred"
            icon={<Ico name="warn" />}
            label="Deferred"
            value="1.6"
            unit="%"
            detail="212 greylisted"
            spark={<Sparkline values={TREND.deferred} tone="warn" />}
          />
          <Metric
            href="#infrastructure/metrics/returned"
            icon={<Ico name="fail" />}
            label="Returned"
            value="0.6"
            unit="%"
            detail="+0.2 pt"
            tone="fail"
            spark={<Sparkline values={TREND.returned} tone="fail" />}
          />
        </Metrics>
        <Card title={`Amazon SES, ${ACCOUNT}`} aside={<p>Observe</p>}>
          <DataTable
            bare
            label="Amazon SES account health by region"
            columns={REGION_HEALTH}
            rows={REGIONS}
            rowKey={(r) => r.region}
            rowHref={() => `#settings/providers/aws-${ACCOUNT}`}
          />
        </Card>
        <Card title="Volume by hour" aside={<Legend series={SERIES} />}>
          <BarChart
            label="Messages per hour over 24 hours, stacked by status"
            series={SERIES}
            data={HOURS}
          />
        </Card>
        <Card title="Sources" aside={<span className="af-muted af-text-caption">24h</span>}>
          <DataTable
            bare
            label="Sources"
            columns={SOURCE_COLUMNS}
            rows={SOURCES}
            rowKey={(s) => s.name}
            rowHref={(s) => `#infrastructure/messages?source=${s.name}`}
          />
        </Card>
        <div className="af-columns">
          <Card title="Needs attention" aside={<span className="af-count">4</span>}>
            <Attention
              items={[
                {
                  id: "return-path",
                  tone: "fail",
                  title: "Return-Path CNAME does not match",
                  detail:
                    "bounce.example.com points to bounce.example.net. Bounces will not reach this instance.",
                  action: <Button size="sm">Fix</Button>,
                },
                {
                  id: "sandbox",
                  tone: "warn",
                  title: "Amazon SES eu-west-1 is in the sandbox",
                  detail:
                    "Mail from this region reaches verified addresses only, at most 200 in 24 hours.",
                  action: (
                    <Button size="sm" render={<a href={`#settings/providers/aws-${ACCOUNT}`} />}>
                      Details
                    </Button>
                  ),
                },
                {
                  id: "ptr",
                  tone: "warn",
                  title: "203.0.113.25 has no matching PTR",
                  detail:
                    "The HELO name is mail.example.com; reverse DNS returns nothing. Some receivers defer on this.",
                  action: <Button size="sm">Details</Button>,
                },
                {
                  id: "dmarc",
                  tone: "warn",
                  icon: <Ico name="clock" />,
                  title: "DMARC record pending for 2 days",
                  detail: "Without DMARC, large receivers apply their own policy.",
                  action: <Button size="sm">Copy record</Button>,
                },
              ]}
            />
          </Card>
          <Card title="Top reply codes" aside={<p>24h</p>}>
            <DataTable
              bare
              label="Top reply codes"
              columns={REPLY_COLUMNS}
              rows={REPLIES}
              rowKey={(r) => r.code}
            />
          </Card>
        </div>
      </Refreshing>
    </Console>
  );
}

type Delivery = {
  id: string;
  event: string;
  status: StatusKind;
  word: string;
  icon?: string;
  code: string;
  attempt: number;
  duration: string;
  time: string;
};

const DELIVERIES: Delivery[] = [
  {
    id: "1",
    event: "message.delivered",
    status: "ok",
    word: "Delivered",
    code: "200",
    attempt: 1,
    duration: "84 ms",
    time: "14:31:07",
  },
  {
    id: "2",
    event: "message.deferred",
    status: "ok",
    word: "Delivered",
    code: "200",
    attempt: 1,
    duration: "91 ms",
    time: "14:30:52",
  },
  {
    id: "3",
    event: "message.returned",
    status: "warn",
    word: "Retrying",
    icon: "refresh",
    code: "503",
    attempt: 2,
    duration: "1,204 ms",
    time: "14:30:18",
  },
  {
    id: "4",
    event: "message.delivered",
    status: "ok",
    word: "Delivered",
    code: "200",
    attempt: 1,
    duration: "77 ms",
    time: "14:30:40",
  },
  {
    id: "5",
    event: "message.complained",
    status: "fail",
    word: "Failed",
    code: "404",
    attempt: 5,
    duration: "112 ms",
    time: "13:02:11",
  },
];

const DELIVERY_COLUMNS: Column<Delivery>[] = [
  { id: "event", header: "Event", width: 200, mono: true, cell: (d) => d.event },
  {
    id: "status",
    header: "Status",
    width: 110,
    cell: (d) => (
      <Status status={d.status} icon={d.icon ? <Ico name={d.icon} size={14} /> : undefined}>
        {d.word}
      </Status>
    ),
  },
  {
    id: "code",
    header: "Code",
    width: 70,
    mono: true,
    cell: (d) => d.code,
  },
  {
    id: "attempt",
    header: "Attempt",
    width: 70,
    align: "end",
    mono: true,
    cell: (d) => d.attempt,
  },
  {
    id: "duration",
    header: "Duration",
    width: 110,
    align: "end",
    mono: true,
    cell: (d) => d.duration,
  },
  { id: "time", header: "Time, UTC", width: 110, align: "end", mono: true, cell: (d) => d.time },
];

function DeliveryMore() {
  const [shown, setShown] = useState(25);
  return <LoadMore shown={shown} total={3912} onLoadMore={() => setShown((n) => n + 25)} />;
}

export function WebhookScreen() {
  return (
    <Console view="infrastructure" page="webhooks">
      <PageHeader
        crumbs="Webhooks"
        title="https://hooks.example.com/afluem"
        mono
        actions={
          <>
            <Button>Send test event</Button>
            <Button>
              <Ico name="pause" />
              Disable
            </Button>
          </>
        }
      />
      <div className="af-split">
        <div className="af-stack">
          <Toolbar end={<FilterChip label="Status" />}>
            <h2>Deliveries</h2>
          </Toolbar>
          <DataTable
            label="Deliveries"
            columns={DELIVERY_COLUMNS}
            rows={DELIVERIES}
            rowKey={(d) => d.id}
            rowHref={(d) => `#infrastructure/webhooks/hooks/deliveries/${d.id}`}
            rowNavigation
            footer={<DeliveryMore />}
          />
        </div>
        <Panel label="Webhook settings">
          <PanelSection title="Endpoint">
            <PanelRow label="Status">
              <Status status="ok">Enabled</Status>
            </PanelRow>
            <PanelRow label="Events">
              <span className="af-mono">message.*</span>
            </PanelRow>
            <PanelRow label="Success, 24h">
              <span className="af-mono">99.6%</span>
            </PanelRow>
          </PanelSection>
          <PanelSection title="Signing secret">
            <SecretField
              label="signing secret"
              preview="whsec_••••••••••••••••3kQe"
              reveal={() => "whsec_8Jd2Lq0ZpT7mVx4Rk1Nb6Hc3kQe"}
            />
            <PanelRow
              label={
                <span className="af-muted af-text-caption">
                  Header <span className="af-mono">Afluem-Signature</span>
                </span>
              }
            >
              <Button variant="ghost" size="sm">
                Roll secret
              </Button>
            </PanelRow>
          </PanelSection>
          <PanelSection title="Retries">
            <PanelRow label="Schedule">
              <span className="af-mono">5 tries over 24h</span>
            </PanelRow>
            <PanelRow label="Then">Disabled, admins notified</PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}
