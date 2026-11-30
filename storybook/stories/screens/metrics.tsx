import {
  AgeMatrix,
  Attention,
  Button,
  Card,
  type Column,
  DataTable,
  Delta,
  FilterChip,
  Legend,
  LiveState,
  Metric,
  MetricHero,
  MetricTabs,
  PageHeader,
  RangePicker,
  ReplySample,
  Segmented,
  ShareBar,
  Sparkline,
  TimeSeriesChart,
  Toolbar,
} from "@afluem/react";
import { type ReactNode, useState } from "react";
import { Console, Ico } from "./console.tsx";

type Page = "sent" | "delivered" | "deferred" | "returned";

const HOURS = Array.from({ length: 24 }, (_, i) => `${String((15 + i) % 24).padStart(2, "0")}:00`);
const SENT = [
  701, 690, 612, 398, 288, 270, 190, 205, 250, 200, 365, 300, 450, 610, 655, 820, 860, 970, 825,
  830, 960, 985, 965, 682,
];
const RATE = [
  98.9, 98.8, 99.0, 98.7, 98.9, 99.1, 99.0, 98.8, 98.6, 98.4, 98.1, 97.6, 97.9, 98.3, 98.5, 98.6,
  98.7, 98.4, 98.2, 98.0, 98.3, 98.6, 98.5, 98.4,
];
const BEFORE = [
  98.8, 98.9, 98.9, 99.0, 98.8, 98.9, 99.0, 99.1, 98.9, 98.8, 98.7, 98.6, 98.8, 98.9, 98.9, 98.8,
  98.9, 98.8, 98.7, 98.9, 98.9, 98.8, 98.9, 98.8,
];
const DEFERRED = [8, 7, 6, 4, 3, 3, 2, 2, 3, 2, 4, 3, 5, 6, 7, 9, 10, 11, 12, 46, 71, 88, 94, 72];
const DEFERRED_BEFORE = [
  7, 7, 6, 5, 4, 3, 3, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10, 9, 10, 11, 10, 11, 10,
];

function MetricPage({ page, children }: { page: Page; children: ReactNode }) {
  const [range, setRange] = useState<"1h" | "24h" | "7d" | "30d" | "custom">("24h");
  const title = {
    sent: "Sent",
    delivered: "Delivered",
    deferred: "Deferred",
    returned: "Returned",
  }[page];
  return (
    <Console view="infrastructure" page="overview">
      <PageHeader
        crumbs="Overview"
        title={title}
        description="Last 24 hours, times in UTC."
        actions={
          <>
            <LiveState state="live" at="14:32:05" />
            <RangePicker
              presets={(["1h", "24h", "7d", "30d"] as const).map((value) => ({
                value,
                label: value,
              }))}
              value={range}
              onValueChange={setRange}
              onRangeChange={() => setRange("custom")}
            />
            <Button render={<a href="#infrastructure/messages" />}>
              Messages
              <Ico name="arrow" />
            </Button>
          </>
        }
      />
      <MetricTabs label="Metric">
        <Metric
          href="#infrastructure/sent"
          current={page === "sent"}
          icon={<Ico name="send" />}
          label="Sent"
          value="13,756"
          detail="-1.7%"
        />
        <Metric
          href="#infrastructure/delivered"
          current={page === "delivered"}
          icon={<Ico name="ok" />}
          label="Delivered"
          value="98.5"
          unit="%"
          detail="-0.3 pt"
          tone="fail"
        />
        <Metric
          href="#infrastructure/deferred"
          current={page === "deferred"}
          icon={<Ico name="clock" />}
          label="Deferred"
          value="0.9"
          unit="%"
          detail="124 in queue"
        />
        <Metric
          href="#infrastructure/returned"
          current={page === "returned"}
          icon={<Ico name="fail" />}
          label="Returned"
          value="0.6"
          unit="%"
          detail="0.0 pt"
        />
      </MetricTabs>
      {children}
    </Console>
  );
}

type Provider = {
  name: string;
  sent: string;
  share: number;
  rate: string;
  delta: number;
  p95: string;
  trend: number[];
};

const PROVIDERS: Provider[] = [
  {
    name: "Gmail",
    sent: "5,412",
    share: 0.393,
    rate: "99.2%",
    delta: 0.1,
    p95: "4.1 s",
    trend: [99.1, 99.2, 99.3, 99.1, 99.2, 99.3, 99.2],
  },
  {
    name: "Microsoft 365",
    sent: "2,388",
    share: 0.174,
    rate: "96.1%",
    delta: -2.4,
    p95: "48.0 s",
    trend: [98.6, 98.4, 97.9, 96.0, 94.8, 95.9, 96.4],
  },
  {
    name: "Outlook.com",
    sent: "1,604",
    share: 0.117,
    rate: "98.4%",
    delta: -0.2,
    p95: "12.3 s",
    trend: [98.6, 98.5, 98.4, 98.2, 98.3, 98.4, 98.4],
  },
  {
    name: "Yahoo",
    sent: "1,121",
    share: 0.081,
    rate: "98.9%",
    delta: 0,
    p95: "6.8 s",
    trend: [98.9, 98.8, 99.0, 98.9, 98.9, 98.8, 98.9],
  },
  {
    name: "Apple iCloud",
    sent: "702",
    share: 0.051,
    rate: "99.4%",
    delta: 0.1,
    p95: "3.2 s",
    trend: [99.3, 99.4, 99.4, 99.5, 99.4, 99.3, 99.4],
  },
  {
    name: "Other",
    sent: "2,529",
    share: 0.184,
    rate: "98.6%",
    delta: -0.1,
    p95: "9.7 s",
    trend: [98.7, 98.6, 98.7, 98.5, 98.6, 98.6, 98.6],
  },
];

const PROVIDER_COLUMNS: Column<Provider>[] = [
  { id: "name", header: "Provider", cell: (p) => p.name },
  { id: "sent", header: "Sent", width: 90, align: "end", mono: true, cell: (p) => p.sent },
  {
    id: "share",
    header: "Share",
    width: 200,
    cell: (p) => <ShareBar value={p.share}>{(p.share * 100).toFixed(1)}%</ShareBar>,
  },
  { id: "rate", header: "Delivered", width: 100, align: "end", mono: true, cell: (p) => p.rate },
  {
    id: "delta",
    header: "Change",
    width: 110,
    align: "end",
    cell: (p) => <Delta value={p.delta} unit="pt" better="up" />,
  },
  { id: "p95", header: "p95", width: 90, align: "end", mono: true, cell: (p) => p.p95 },
  {
    id: "trend",
    header: "Trend",
    width: 110,
    cell: (p) => <Sparkline values={p.trend} tone={p.delta <= -1 ? "fail" : "neutral"} />,
  },
];

export function DeliveredScreen() {
  const [by, setBy] = useState("provider");
  return (
    <MetricPage page="delivered">
      <Toolbar
        end={
          <Segmented
            label="Compare"
            value="previous"
            onValueChange={() => {}}
            options={[
              { value: "previous", label: "Previous 24h" },
              { value: "off", label: "Off" },
            ]}
          />
        }
      >
        <FilterChip label="Provider" />
        <FilterChip label="Sending domain" />
        <FilterChip label="Source" />
        <FilterChip label="IP pool" />
      </Toolbar>
      <MetricHero
        label="Delivered"
        value="98.5"
        unit="%"
        change={
          <>
            <Delta value={-0.3} unit="pt" better="up" />
            from 98.8%
          </>
        }
        count="13,549 of 13,756"
        facts={[
          { label: "First attempt", value: "97.2%" },
          { label: "Time to deliver, p50", value: "1.6 s" },
          { label: "Time to deliver, p95", value: "14.2 s" },
          { label: "Over TLS", value: "99.4%" },
        ]}
      >
        <Legend
          series={[
            { id: "now", label: "Delivered", tone: "airmail", mark: "line" },
            { id: "before", label: "Previous 24h", tone: "neutral", mark: "dash" },
            { id: "floor", label: "95%", tone: "warn", mark: "dash" },
          ]}
        />
        <TimeSeriesChart
          label="Delivered rate per hour, last 24 hours, 98.5%, down 0.3 points"
          buckets={HOURS}
          series={[
            { id: "now", label: "Delivered", tone: "airmail", values: RATE },
            {
              id: "before",
              label: "Previous 24h",
              tone: "neutral",
              values: BEFORE,
              variant: "ghost",
            },
          ]}
          domain={[94, 100]}
          format={(v) => `${v.toFixed(1)}%`}
          references={[{ value: 95, label: "95%", tone: "warn" }]}
          partialFrom={23}
          strip={{ label: "Sent", values: SENT }}
          onRangeSelect={() => {}}
        />
      </MetricHero>
      <Card
        title="Breakdown"
        aside={
          <Segmented
            label="Break down by"
            value={by}
            onValueChange={setBy}
            options={[
              { value: "provider", label: "Provider" },
              { value: "domain", label: "Sending domain" },
              { value: "source", label: "Source" },
              { value: "pool", label: "IP pool" },
            ]}
          />
        }
      >
        <DataTable
          bare
          label="Delivered by provider"
          columns={PROVIDER_COLUMNS}
          rows={PROVIDERS}
          rowKey={(p) => p.name}
          rowHref={(p) => `#infrastructure/delivered?provider=${p.name}`}
        />
      </Card>
    </MetricPage>
  );
}

export function DeferredScreen() {
  return (
    <MetricPage page="deferred">
      <Attention
        items={[
          {
            id: "m365",
            tone: "warn",
            title: "Microsoft 365 is deferring 1 in 6 attempts",
            detail:
              "421 4.7.28 since 10:02. 38 per minute against a limit of 40 for this provider.",
            action: <Button size="sm">Sending limits</Button>,
          },
        ]}
      />
      <MetricHero
        label="In queue now"
        value="124"
        change={
          <>
            <Delta value={0.2} unit="pt" better="down" />
            0.9% deferred
          </>
        }
        facts={[
          { label: "Retrying", value: "106" },
          { label: "Not attempted yet", value: "18" },
          { label: "Oldest", value: "3h 12m" },
          { label: "Expire within 24h", value: "0" },
        ]}
      >
        <Legend
          series={[
            { id: "now", label: "Deferred attempts", tone: "warn", mark: "line" },
            { id: "before", label: "Previous 24h", tone: "neutral", mark: "dash" },
          ]}
        />
        <TimeSeriesChart
          label="Deferred attempts per hour, last 24 hours, rising from 10:00"
          buckets={HOURS}
          series={[
            { id: "now", label: "Deferred attempts", tone: "warn", values: DEFERRED },
            {
              id: "before",
              label: "Previous 24h",
              tone: "neutral",
              values: DEFERRED_BEFORE,
              variant: "ghost",
            },
          ]}
          partialFrom={23}
          strip={{ label: "Sent", values: SENT }}
        />
      </MetricHero>
      <Card title="Reasons" aside={<span className="af-count">3</span>}>
        <div className="af-card-body af-stack">
          <ReplySample
            cause="Rate limited by receiver"
            code="421 4.7.28"
            text="421 4.7.28 Server busy, try again later from [203.0.113.25]"
            meta="312 attempts, Microsoft 365, last at 14:31"
          />
          <ReplySample
            cause="Receiver policy"
            code="451 4.7.1"
            text="451 4.7.1 Greylisted, please try again in 300 seconds"
            meta="118 attempts, other providers, last at 14:28"
          />
          <ReplySample
            cause="No route to the receiver"
            code="no reply"
            text="connect timed out after 10s on port 25 to mx.example.net"
            meta="27 attempts, last at 13:58"
          />
        </div>
      </Card>
      <Card title="Queue age by provider" aside={<p>Now</p>}>
        <AgeMatrix
          label="Messages in queue by provider and age"
          rowHeader="Provider"
          columns={["5m", "10m", "20m", "40m", "80m", "160m", "320m", "640m+"]}
          rows={[
            { id: "m365", label: "Microsoft 365", values: [14, 11, 16, 21, 18, 9, 0, 0] },
            { id: "gmail", label: "Gmail", values: [6, 2, 1, 0, 0, 0, 0, 0] },
            { id: "outlook", label: "Outlook.com", values: [3, 1, 2, 1, 0, 0, 0, 0] },
            { id: "other", label: "Other", values: [5, 3, 2, 3, 2, 1, 2, 1] },
          ]}
          total
        />
      </Card>
    </MetricPage>
  );
}
