import {
  AgeMatrix,
  BarChart,
  type BarSeries,
  Card,
  Delta,
  Legend,
  LiveState,
  RankedBars,
  ShareBar,
  Sparkline,
  TimeSeriesChart,
} from "@afluem/react";
import { useState } from "react";

const SERIES: BarSeries[] = [
  { id: "delivered", label: "Delivered", tone: "neutral" },
  { id: "deferred", label: "Deferred", tone: "warn" },
  { id: "returned", label: "Returned", tone: "fail" },
];

const HOURS = [165, 176, 273, 200, 335, 315, 375, 571, 629, 710, 774, 925].map((ok, hour) => ({
  label: `${String(hour * 2).padStart(2, "0")}:00`,
  title: `Nov 30, ${String(hour * 2).padStart(2, "0")}:00`,
  values: [ok, Math.round(ok / 40), Math.round(ok / 110)],
}));

export default {
  title: "React/Charts",
  component: BarChart,
  subcomponents: {
    Legend,
    Sparkline,
    TimeSeriesChart,
    Delta,
    ShareBar,
    RankedBars,
    AgeMatrix,
    LiveState,
  },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "Counts and rates over time in the status colors. A chart has a name, its colors are named in a legend, and the numbers it shows are also written somewhere on the page. A sparkline is decoration beside a number. The metric pages of Infrastructure add a time series with its previous period, a change against it, shares in rows, the queue by age, and whether the page is live.",
      },
    },
  },
};

export const VolumeByHour = {
  args: {
    label: "Messages per two hours over one day, stacked by status",
    series: SERIES,
    data: HOURS,
    every: 2,
  },
  render: (args: Parameters<typeof BarChart>[0]) => (
    <Card title="Volume" aside={<Legend series={SERIES} />}>
      <BarChart {...args} />
    </Card>
  ),
};

export const Sparklines = {
  render: () => (
    <div className="af-row">
      {(["neutral", "ok", "warn", "fail"] as const).map((tone) => (
        <span key={tone} className="af-metric-delta">
          <span>{tone}</span>
          <Sparkline
            tone={tone}
            values={[6, 14, 16, 13, 20, 18, 12, 12, 4, 5, 5, 0, 3, 8, 9, 14]}
          />
        </span>
      ))}
    </div>
  ),
};

const RATE = [
  98.9, 98.8, 99.0, 98.7, 98.9, 99.1, 99.0, 98.8, 98.6, 98.4, 98.1, 97.6, 97.9, 98.3, 98.5, 98.6,
  98.7, 98.4, 98.2, 98.0, 98.3, 98.6, 98.5, 98.4,
];
const BEFORE = [
  98.8, 98.9, 98.9, 99.0, 98.8, 98.9, 99.0, 99.1, 98.9, 98.8, 98.7, 98.6, 98.8, 98.9, 98.9, 98.8,
  98.9, 98.8, 98.7, 98.9, 98.9, 98.8, 98.9, 98.8,
];
const SENT = [
  701, 690, 612, 398, 288, 270, 190, 205, 250, 200, 365, 300, 450, 610, 655, 820, 860, 970, 825,
  830, 960, 985, 965, 682,
];
const HOUR_LABELS = SENT.map((_, i) => `${String((15 + i) % 24).padStart(2, "0")}:00`);

const LINES: BarSeries[] = [
  { id: "now", label: "Delivered", tone: "neutral", mark: "line" },
  { id: "before", label: "Previous 24h", tone: "neutral", mark: "dash" },
  { id: "floor", label: "95%", tone: "warn", mark: "dash" },
];

function TimeSeriesStory() {
  const [range, setRange] = useState("drag across the chart to select buckets");
  return (
    <Card title="Delivered" aside={<Legend series={LINES} />}>
      <TimeSeriesChart
        label="Delivered rate per hour, last 24 hours, 98.5%, down 0.3 points"
        buckets={HOUR_LABELS}
        series={[
          { id: "now", label: "Delivered", tone: "neutral", values: RATE },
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
        weak={[6]}
        strip={{ label: "Sent", values: SENT }}
        onRangeSelect={(from, to) => setRange(`${HOUR_LABELS[from]} to ${HOUR_LABELS[to]}`)}
      />
      <p className="af-muted af-mono" style={{ margin: "0 16px 12px" }}>
        Selected: {range}
      </p>
    </Card>
  );
}

export const TimeSeries = {
  parameters: {
    docs: {
      description: {
        story:
          "The rate as the neutral line with the previous period dashed, a threshold, the hour still filling hatched, a point resting on few messages drawn hollow, and the messages sent under it. Hover or focus it and use the arrow keys, Home and End to read a bucket; drag across buckets to select a range.",
      },
    },
  },
  render: () => <TimeSeriesStory />,
};

const wave = (base: number, swing: number, phase: number) =>
  SENT.map((_, i) => Number((base + swing * Math.sin((i + phase) / 3.2)).toFixed(2)));

const DMARC_SERIES: BarSeries[] = [
  { id: "compliant", label: "Compliant", tone: "neutral" },
  { id: "forwarded", label: "Forwarded", tone: "faint" },
  { id: "noncompliant", label: "Non-compliant", tone: "warn" },
  { id: "threat", label: "Threat", tone: "fail" },
];

const DMARC_DAYS = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 10, 5 + i));
  const weekend = date.getUTCDay() % 6 === 0 ? 0.55 : 1;
  const label = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  return {
    label,
    title: date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }),
    values: [
      Math.round(10200 * weekend + ((i * 37) % 11) * 90),
      Math.round(60 * weekend),
      Math.round(720 * weekend + ((i * 13) % 7) * 20),
      [3, 11, 19, 26].includes(i) ? 900 + ((i * 53) % 5) * 300 : 0,
    ],
  };
});

export const ByResult = {
  parameters: {
    docs: {
      description: {
        story:
          "Messages per day stacked by DMARC result: the bulk that passed in neutral, forwarded mail faint, the status colors only for what needs attention. The chart draws at its width, so its text keeps its size, and the axis labels days at least 56px apart.",
      },
    },
  },
  render: () => (
    <Card title="Messages by DMARC result" aside={<Legend series={DMARC_SERIES} />}>
      <BarChart
        label="Messages per day by DMARC result, last 30 days"
        series={DMARC_SERIES}
        data={DMARC_DAYS}
        every={1}
      />
    </Card>
  ),
};

export const TimeSeriesSplit = {
  parameters: {
    docs: {
      description: {
        story:
          "One value split by a dimension: the value the page is about as the neutral line, the others thin and faint under it, each named at its last value. The tooltip lists them largest first.",
      },
    },
  },
  render: () => (
    <Card title="Delivered rate by provider">
      <TimeSeriesChart
        label="Delivered rate per hour by provider, last 24 hours, Gmail 98.5%"
        buckets={HOUR_LABELS}
        series={[
          { id: "gmail", label: "Gmail", tone: "neutral", values: RATE },
          {
            id: "microsoft",
            label: "Microsoft 365",
            tone: "neutral",
            values: wave(97.6, 0.5, 2),
            variant: "context",
          },
          {
            id: "outlook",
            label: "Outlook.com",
            tone: "neutral",
            values: wave(96.4, 0.7, 5),
            variant: "context",
          },
          {
            id: "yahoo",
            label: "Yahoo",
            tone: "neutral",
            values: wave(95.6, 0.6, 9),
            variant: "context",
          },
        ]}
        domain={[94, 100]}
        format={(v) => `${v.toFixed(1)}%`}
        endLabels
      />
    </Card>
  ),
};

export const Ranked = {
  parameters: {
    docs: {
      description: {
        story:
          "One value split by a dimension over the range, the largest first: the bar in neutral ink against the largest row, the previous period as a mark across it, the number, and its change as a quiet delta.",
      },
    },
  },
  render: () => (
    <Card title="Sent by provider">
      <div style={{ padding: "4px 16px 16px" }}>
        <RankedBars
          label="Sent by provider, last 7 days"
          head={{ label: "Provider", value: "Sent", delta: "Change" }}
          rows={[
            {
              label: "Gmail",
              value: 1,
              previous: 0.92,
              display: "256,736",
              delta: <Delta value={8.7} unit="%" quiet />,
            },
            {
              label: "Microsoft 365",
              value: 0.457,
              previous: 0.49,
              display: "117,417",
              delta: <Delta value={-6.7} unit="%" quiet />,
            },
            {
              label: "Outlook.com",
              value: 0.305,
              previous: 0.3,
              display: "78,220",
              delta: <Delta value={1.6} unit="%" quiet />,
            },
            {
              label: "Yahoo",
              value: 0.281,
              previous: 0.281,
              display: "72,188",
              delta: <Delta value={0} unit="%" quiet />,
            },
            { label: "mx.partner.example", value: 0.012, display: "3,104", mono: true },
          ]}
        />
      </div>
    </Card>
  ),
};

export const Deltas = {
  render: () => (
    <div className="af-row">
      <Delta value={0.4} unit="pt" better="up" />
      <Delta value={-0.3} unit="pt" better="up" />
      <Delta value={0.7} unit="pt" better="down" />
      <Delta value={-1.7} unit="%" />
      <Delta value={0} unit="pt" better="up" />
      <Delta value={0} unit="pt" better="up" quiet />
    </div>
  ),
};

export const Shares = {
  render: () => (
    <div className="af-narrow af-stack">
      <ShareBar value={0.393}>39.3%</ShareBar>
      <ShareBar value={1.6 / 3} threshold={2 / 3}>
        1.6%
      </ShareBar>
      <ShareBar value={2.6 / 3} threshold={2 / 3} tone="fail">
        2.6%
      </ShareBar>
    </div>
  ),
};

export const QueueAge = {
  render: () => (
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
  ),
};

export const LiveStates = {
  render: () => (
    <div className="af-stack">
      <LiveState state="live" at="14:32:05" />
      <LiveState state="paused" at="11-24 to 11-30" />
      <LiveState state="stale" at="14:20:11" />
    </div>
  ),
};

function LiveDemo() {
  const [paused, setPaused] = useState(false);
  const [updatedAt] = useState(() => Date.now() - 12_000);
  return (
    <LiveState
      state={paused ? "paused" : "live"}
      at="21:44:59"
      updatedAt={updatedAt}
      onToggle={() => setPaused((p) => !p)}
    />
  );
}

export const LiveUpdates = {
  parameters: {
    docs: {
      description: {
        story:
          "With `updatedAt`, the state counts the seconds since the last update; with `onToggle`, it is the button that pauses and resumes them.",
      },
    },
  },
  render: () => <LiveDemo />,
};
