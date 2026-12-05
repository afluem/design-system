import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TimeSeriesChart } from "./time-series-chart.tsx";

const BUCKETS = ["12:00", "13:00", "14:00", "15:00"];
const pct = (v: number) => `${v.toFixed(1)}%`;

function chart(props: Partial<Parameters<typeof TimeSeriesChart>[0]> = {}) {
  return render(
    <TimeSeriesChart
      label="Delivered rate per hour, 98.5%"
      buckets={BUCKETS}
      series={[
        { id: "now", label: "Delivered", tone: "airmail", values: [98.9, 98.1, null, 98.5] },
        {
          id: "before",
          label: "Previous 24h",
          tone: "neutral",
          values: [98.8, 98.7, 98.9, 98.8],
          variant: "ghost",
        },
      ]}
      domain={[94, 100]}
      format={pct}
      strip={{ label: "Sent", values: [701, 690, 612, 398] }}
      {...props}
    />,
  );
}

describe("TimeSeriesChart", () => {
  it("is one focusable figure named for what it shows, with round ticks in the page's format", () => {
    const { container } = chart();
    const group = screen.getByRole("figure", { name: "Delivered rate per hour, 98.5%" });
    expect(group.tabIndex).toBe(0);
    const ticks = [...container.querySelectorAll("svg > g > text")].map((t) => t.textContent);
    expect(ticks.slice(0, 4)).toEqual(["94.0%", "96.0%", "98.0%", "100.0%"]);
  });

  it("breaks a line where a bucket has no value instead of drawing through it", () => {
    const { container } = chart();
    const lines = [...container.querySelectorAll("path[stroke-width='2.25']")];
    expect(lines).toHaveLength(2);
    expect(lines[0]?.getAttribute("d")?.match(/M/g)).toHaveLength(1);
  });

  it("reads one bucket at a time with the arrow keys and says it in the tooltip", () => {
    chart({ partialFrom: 3 });
    const group = screen.getByRole("figure");
    const tooltip = screen.getByRole("status", { hidden: true });
    expect(tooltip.hidden).toBe(true);
    fireEvent.keyDown(group, { key: "ArrowLeft" });
    expect(tooltip.hidden).toBe(false);
    expect(tooltip.textContent).toBe("15:00, partialDelivered98.5%Previous 24h98.8%Sent398");
    fireEvent.keyDown(group, { key: "Home" });
    expect(tooltip.textContent).toContain("12:00Delivered98.9%");
    fireEvent.keyDown(group, { key: "ArrowRight" });
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(tooltip.textContent).toContain("14:00Delivered-");
    fireEvent.keyDown(group, { key: "Escape" });
    expect(tooltip.hidden).toBe(true);
  });

  it("draws thresholds with their value and hatches the buckets still filling", () => {
    const { container } = chart({
      references: [{ value: 95, label: "95%", tone: "warn" }],
      partialFrom: 3,
    });
    const ref = container.querySelector(".af-timeseries-reference");
    expect(ref?.getAttribute("data-tone")).toBe("warn");
    expect(ref?.textContent).toBe("95%");
    expect(container.querySelector(".af-timeseries-partial")).toBeTruthy();
  });

  it("draws a weak bucket's point hollow", () => {
    const { container } = chart({ weak: [1, 2] });
    expect(container.querySelectorAll(".af-timeseries-weak")).toHaveLength(1);
  });

  it("reports the buckets a drag went across", () => {
    const onRangeSelect = vi.fn();
    const { container } = chart({ onRangeSelect });
    const svg = container.querySelector("svg") as SVGSVGElement;
    svg.getBoundingClientRect = () => ({
      left: 0,
      width: 720,
      top: 0,
      height: 232,
      right: 720,
      bottom: 232,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    fireEvent.pointerDown(svg, { clientX: 600 });
    fireEvent.pointerMove(svg, { clientX: 300 });
    fireEvent.pointerUp(svg, { clientX: 100 });
    expect(onRangeSelect).toHaveBeenCalledWith(0, 3);
    fireEvent.pointerDown(svg, { clientX: 300 });
    fireEvent.pointerUp(svg, { clientX: 310 });
    expect(onRangeSelect).toHaveBeenCalledTimes(1);
  });

  it("draws the values beside the line thin and under it, each labeled at its last value", () => {
    const { container } = chart({
      endLabels: true,
      series: [
        { id: "gmail", label: "Gmail", tone: "neutral", values: [98.9, 98.1, 98.4, 98.5] },
        {
          id: "yahoo",
          label: "Yahoo",
          tone: "neutral",
          values: [97.1, 97.4, 97.2, null],
          variant: "context",
        },
        {
          id: "outlook",
          label: "Outlook.com and its consumer domains",
          tone: "neutral",
          values: [98.6, 98.4, 98.5, 98.5],
          variant: "context",
        },
      ],
    });
    const ends = [...container.querySelectorAll(".af-timeseries-end")];
    expect(ends.map((t) => t.textContent)).toEqual(["Gmail", "Outlook.com and...", "Yahoo"]);
    const [gmail, outlook] = ends.map((t) => Number(t.getAttribute("y")));
    expect(Math.abs((outlook ?? 0) - (gmail ?? 0))).toBeGreaterThanOrEqual(16);
    expect(container.querySelector("svg path[opacity]")).toBeNull();
    expect(ends[0]?.getAttribute("data-variant")).toBe("line");
    const paths = [...container.querySelectorAll("svg path[fill='none']")];
    expect(paths.at(-1)?.getAttribute("stroke")).toBe("var(--af-color-control-border)");
    expect(paths.at(-1)?.getAttribute("stroke-width")).toBe("2.25");
    expect(paths[0]?.getAttribute("stroke")).toBe("var(--af-color-line-strong)");
    expect(paths[0]?.getAttribute("stroke-width")).toBe("1.5");
  });
});
