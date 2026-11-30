import { BarChart, type BarSeries, Card, Legend, Sparkline } from "@afluem/react";

const SERIES: BarSeries[] = [
  { id: "delivered", label: "Delivered", tone: "neutral" },
  { id: "deferred", label: "Deferred", tone: "warn" },
  { id: "returned", label: "Returned", tone: "fail" },
];

const HOURS = [165, 176, 273, 200, 335, 315, 375, 571, 629, 710, 774, 925].map((ok, hour) => ({
  label: `${String(hour * 2).padStart(2, "0")}:00`,
  values: [ok, Math.round(ok / 40), Math.round(ok / 110)],
}));

export default {
  title: "React/Charts",
  component: BarChart,
  subcomponents: { Legend, Sparkline },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "Counts over time in the status colors. A chart is one image with a name, its colors are named in a legend, and the numbers it shows are also written somewhere on the page. A sparkline is decoration beside a number.",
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
