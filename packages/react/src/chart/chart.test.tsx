import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Attention } from "../attention/attention.tsx";
import { Metric, MetricTabs } from "../metric/metric.tsx";
import { PanelRow } from "../panel/panel.tsx";
import { SecretField } from "../secret-field/secret-field.tsx";
import { BarChart, Legend } from "./bar-chart.tsx";
import { Sparkline } from "./sparkline.tsx";

const SERIES = [
  { id: "delivered", label: "Delivered", tone: "ok" as const },
  { id: "deferred", label: "Deferred", tone: "warn" as const },
];

describe("Sparkline", () => {
  it("runs from the first value to the last across its box, hidden from assistive technology", () => {
    const { container } = render(<Sparkline values={[10, 30, 20]} />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    const line = container.querySelectorAll("path")[1]?.getAttribute("d");
    expect(line).toBe("M0.0 22.0 L42.0 2.0 L84.0 12.0");
    expect(container.querySelector("circle")?.getAttribute("cx")).toBe("84.0");
  });

  it("draws nothing for fewer than two values and a flat line for equal ones", () => {
    const { container, rerender } = render(<Sparkline values={[5]} />);
    expect(container.querySelector("svg")).toBeNull();
    rerender(<Sparkline values={[5, 5]} />);
    expect(container.querySelectorAll("path")[1]?.getAttribute("d")).toBe("M0.0 22.0 L84.0 22.0");
  });
});

describe("BarChart", () => {
  it("keeps its last width when its box measures narrower than the axis, so no bar goes negative", () => {
    let report: () => void = () => {};
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(cb: () => void) {
          report = cb;
        }
        observe() {}
        disconnect() {}
      },
    );
    const width = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(600);
    const data = [{ label: "00:00", values: [3, 1] }];
    const { container } = render(<BarChart label="x" series={SERIES} data={data} />);
    const svg = container.querySelector("svg[viewBox]");
    expect(svg?.getAttribute("viewBox")).toBe("0 0 600 180");
    width.mockReturnValue(2);
    act(() => report());
    expect(svg?.getAttribute("viewBox")).toBe("0 0 600 180");
    for (const rect of container.querySelectorAll("rect")) {
      expect(Number(rect.getAttribute("width") ?? 0)).toBeGreaterThanOrEqual(0);
    }
    width.mockRestore();
    vi.unstubAllGlobals();
  });

  const data = [
    { label: "00:00", values: [165, 4] },
    { label: "01:00", values: [925, 34] },
  ];

  it("is one figure with a name, on round gridlines in its format that hold the tallest bar", () => {
    const { container } = render(
      <BarChart label="Messages per hour, by status" series={SERIES} data={data} />,
    );
    expect(screen.getByRole("figure", { name: "Messages per hour, by status" })).toBeTruthy();
    const ticks = [...container.querySelectorAll("text")].map((node) => node.textContent);
    expect(ticks).toEqual(["0", "400", "800", "1,200", "00:00"]);
    expect(container.querySelectorAll("rect")).toHaveLength(4);
  });

  it("gives the count of each series and the total of the bucket under the pointer or the keys", () => {
    const titled = [
      { label: "00:00", title: "Nov 30, 00:00", values: [165, 4] },
      { label: "01:00", title: "Nov 30, 01:00", values: [925, 34] },
    ];
    render(<BarChart label="Messages per hour" series={SERIES} data={titled} />);
    const figure = screen.getByRole("figure", { name: "Messages per hour" });
    const tooltip = screen.getByRole("status", { hidden: true });
    expect(tooltip.hidden).toBe(true);
    fireEvent.keyDown(figure, { key: "End" });
    expect(tooltip.hidden).toBe(false);
    expect(tooltip.textContent).toBe(
      `Nov 30, 01:00${SERIES[0]?.label}925${SERIES[1]?.label}34Total959`,
    );
    fireEvent.keyDown(figure, { key: "ArrowLeft" });
    expect(tooltip.textContent).toContain("Nov 30, 00:00");
    expect(tooltip.textContent).toContain("Total169");
    fireEvent.keyDown(figure, { key: "Escape" });
    expect(tooltip.hidden).toBe(true);
  });

  it("stacks a bucket from the baseline up in series order", () => {
    const { container } = render(<BarChart label="x" series={SERIES} data={data} />);
    const [first, second] = [...container.querySelectorAll("rect")];
    const bottom = Number(first?.getAttribute("y")) + Number(first?.getAttribute("height"));
    expect(bottom).toBeCloseTo(160);
    expect(Number(second?.getAttribute("y")) + Number(second?.getAttribute("height"))).toBeCloseTo(
      Number(first?.getAttribute("y")),
    );
  });

  it("names its colors in a legend", () => {
    render(<Legend series={SERIES} />);
    expect(screen.getByText("Delivered").querySelector("i")?.getAttribute("data-tone")).toBe("ok");
  });
});

describe("Attention", () => {
  it("says the urgency in words and keeps the action with its item", () => {
    render(
      <Attention
        items={[
          {
            id: "rp",
            tone: "fail",
            title: "Return-Path CNAME does not match",
            detail: "Bounces will not reach this instance.",
            action: <button type="button">Fix</button>,
          },
        ]}
      />,
    );
    const item = screen.getByRole("listitem");
    expect(item.textContent).toBe(
      "Failing: Return-Path CNAME does not matchBounces will not reach this instance.Fix",
    );
  });
});

describe("SecretField", () => {
  const preview = "whsec_••••3kQe";

  it("asks for the secret only on reveal, once, and hides it again", async () => {
    const reveal = vi.fn(() => Promise.resolve("whsec_live_abc3kQe"));
    render(<SecretField label="signing secret" preview={preview} reveal={reveal} />);
    expect(screen.getByText(preview)).toBeTruthy();
    expect(reveal).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Reveal signing secret" }));
    await waitFor(() => expect(screen.getByText("whsec_live_abc3kQe")).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Hide signing secret" }));
    await waitFor(() => expect(screen.getByText(preview)).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Reveal signing secret" }));
    await waitFor(() => expect(screen.getByText("whsec_live_abc3kQe")).toBeTruthy());
    expect(reveal).toHaveBeenCalledTimes(1);
  });

  it("copies the secret without putting it on screen", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    render(
      <SecretField
        label="signing secret"
        preview={preview}
        reveal={() => "whsec_live_abc3kQe"}
        writeText={writeText}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy signing secret" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("whsec_live_abc3kQe"));
    expect(screen.getByText(preview)).toBeTruthy();
    expect(screen.queryByText("whsec_live_abc3kQe")).toBeNull();
  });
});

describe("Metric and PanelRow", () => {
  it("colors a change only when it is told the change is good or bad", () => {
    const { container, rerender } = render(
      <Metric label="Sent" value="18,402" detail="+6.2%" tone="ok" />,
    );
    expect(container.querySelector(".af-metric-delta > span")?.className).toBe("af-ok");
    rerender(<Metric label="Deferred" value="1.6" unit="%" detail="212 greylisted" />);
    expect(container.querySelector(".af-metric-delta > span")?.className).toBe("");
  });

  it("marks the metric whose page is open inside MetricTabs", () => {
    render(
      <MetricTabs label="Metric">
        <Metric label="Sent" value="13,756" href="/sent" />
        <Metric label="Delivered" value="98.5" unit="%" href="/delivered" current />
      </MetricTabs>,
    );
    expect(screen.getByRole("navigation", { name: "Metric" })).toBeTruthy();
    const current = screen.getByRole("link", { current: "page" });
    expect(current.textContent).toBe("Delivered98.5%");
    expect(current.className).toBe("af-metric af-metric--current");
  });

  it("puts the name of a setting before its value", () => {
    render(<PanelRow label="Events">message.*</PanelRow>);
    expect(screen.getByText("Events").parentElement?.textContent).toBe("Eventsmessage.*");
  });
});
