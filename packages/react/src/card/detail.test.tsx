import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CopyButton } from "../copy-button/copy-button.tsx";
import { DnsRecord } from "../dns-record/dns-record.tsx";
import { KeyValue } from "../key-value/key-value.tsx";
import { LinkProvider } from "../link/link.tsx";
import { Metric } from "../metric/metric.tsx";
import { Progress } from "../progress/progress.tsx";
import { Tabs } from "../tabs/tabs.tsx";
import { Timeline } from "../timeline/timeline.tsx";
import { Card } from "./card.tsx";

describe("Tabs", () => {
  const tabs = [
    { id: "records", label: "Records", href: "/d/records", count: 2 },
    { id: "messages", label: "Messages", href: "/d/messages", count: 0 },
  ];

  it("marks the current tab and hides a count of zero", () => {
    render(<Tabs label="Domain" tabs={tabs} current="records" />);
    const nav = screen.getByRole("navigation", { name: "Domain" });
    const links = nav.querySelectorAll("a");
    expect(links[0]?.getAttribute("aria-current")).toBe("page");
    expect(links[0]?.textContent).toBe("Records2");
    expect(links[1]?.hasAttribute("aria-current")).toBe(false);
    expect(links[1]?.textContent).toBe("Messages");
  });

  it("renders its links through the LinkProvider", () => {
    render(
      <LinkProvider render={(props) => <a {...props} data-router="" />}>
        <Tabs label="Domain" tabs={tabs} current="records" />
      </LinkProvider>,
    );
    expect(screen.getByRole("link", { name: "Messages" }).hasAttribute("data-router")).toBe(true);
  });
});

describe("Card", () => {
  it("titles the card with an h2 and pads only when asked", () => {
    const { container, rerender } = render(<Card title="Deliveries">rows</Card>);
    expect(screen.getByRole("heading", { level: 2, name: "Deliveries" })).toBeTruthy();
    expect(container.querySelector(".af-card-body")).toBeNull();
    rerender(
      <Card title="Deliveries" padded>
        rows
      </Card>,
    );
    expect(container.querySelector(".af-card-body")?.textContent).toBe("rows");
  });
});

describe("Timeline", () => {
  it("says how each stage went, not only its color", () => {
    render(
      <Timeline
        items={[
          { id: "a", status: "ok", title: "Accepted from API", time: "14:28:40.118" },
          { id: "b", status: "warn", title: "Attempt 1: 421 4.7.0", detail: "Next try in 60s." },
          { id: "c", status: "pending", title: "Delivered" },
        ]}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual([
      "Done: Accepted from API14:28:40.118",
      "Warning: Attempt 1: 421 4.7.0Next try in 60s.",
      "Not yet: Delivered",
    ]);
    expect(items[2]?.querySelector("svg")).toBeNull();
  });
});

describe("KeyValue", () => {
  it("pairs each label with its value", () => {
    const { container } = render(
      <KeyValue
        wide
        items={[
          { label: "Id", value: "01JDX4Q8ZK3V", mono: true },
          { label: "Size", value: "42 KB" },
        ]}
      />,
    );
    expect(container.querySelector("dl")?.className).toBe("af-kv af-kv--wide");
    expect(screen.getByText("01JDX4Q8ZK3V").className).toBe("af-mono");
    expect(container.querySelectorAll("dt")).toHaveLength(2);
  });
});

describe("CopyButton", () => {
  it("copies the value and says so", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    render(<CopyButton value="v=spf1 -all" label="Copy SPF value" writeText={writeText} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy SPF value" }));
    expect(writeText).toHaveBeenCalledWith("v=spf1 -all");
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied"));
  });

  it("says when the clipboard refuses", async () => {
    render(
      <CopyButton
        value="x"
        label="Copy SPF value"
        writeText={() => Promise.reject(new Error("denied"))}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy SPF value" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copy failed"));
  });
});

describe("DnsRecord", () => {
  it("shows what was found only when it differs, marked as wrong", () => {
    const { container, rerender } = render(
      <DnsRecord name="SPF" host="TXT @" expected="v=spf1 -all" status="ok" word="Verified" />,
    );
    expect(screen.queryByText("Found")).toBeNull();
    expect(screen.getByRole("button", { name: "Copy SPF value" })).toBeTruthy();
    rerender(
      <DnsRecord
        name="Return-Path"
        host="CNAME bounce"
        expected="mail.example.com"
        found="bounce.example.net"
        status="fail"
        word="Mismatch"
      />,
    );
    expect(container.querySelector("code[data-invalid]")?.textContent).toBe("bounce.example.net");
  });
});

describe("Progress and Metric", () => {
  it("keeps the progress value inside its range", () => {
    render(<Progress label="Warm-up" value={45} max={30} />);
    const bar = screen.getByRole("progressbar", { name: "Warm-up" });
    expect(bar.getAttribute("aria-valuenow")).toBe("30");
    expect(bar.getAttribute("aria-valuemax")).toBe("30");
    expect((bar.firstElementChild as HTMLElement).style.width).toBe("100%");
  });

  it("sets the unit small after the number", () => {
    const { container } = render(
      <Metric label="Oldest" value="18" unit="m" detail="partner.example" />,
    );
    expect(container.querySelector(".af-metric-value")?.textContent).toBe("18m");
    expect(container.querySelector(".af-metric-value small")?.textContent).toBe("m");
  });
});
