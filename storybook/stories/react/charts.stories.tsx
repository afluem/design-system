import {
  AgeMatrix,
  BarChart,
  type BarSeries,
  Card,
  Delta,
  Legend,
  LiveState,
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
  subcomponents: { Legend, Sparkline, TimeSeriesChart, Delta, ShareBar, AgeMatrix, LiveState },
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
      {(["airmail", "ok", "warn", "fail"] as const).map((tone) => (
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
  { id: "now", label: "Delivered", tone: "airmail", mark: "line" },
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
          "The rate in airmail with the previous period dashed, a threshold, the hour still filling hatched, a point resting on few messages drawn hollow, and the messages sent under it. Hover or focus it and use the arrow keys, Home and End to read a bucket; drag across buckets to select a range.",
      },
    },
  },
  render: () => <TimeSeriesStory />,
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
