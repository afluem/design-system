import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { parseUtcMinute, RangePicker, rangeLabel } from "./range-picker.tsx";

const PRESETS = [
  {
    value: "24h",
    label: "Last 24 hours",
    range: { from: "2026-11-29 14:00", to: "2026-11-30 14:00" },
  },
  {
    value: "7d",
    label: "Last 7 days",
    range: { from: "2026-11-24 00:00", to: "2026-11-30 14:00" },
  },
];

describe("parseUtcMinute", () => {
  it("reads a real UTC minute and refuses anything else", () => {
    expect(parseUtcMinute("2026-11-24 06:00")).toBe(Date.UTC(2026, 10, 24, 6, 0));
    expect(parseUtcMinute("2026-02-30 06:00")).toBeNull();
    expect(parseUtcMinute("2026-11-24 24:00")).toBeNull();
    expect(parseUtcMinute("24/11/2026 06:00")).toBeNull();
  });
});

describe("rangeLabel", () => {
  it("names whole days by their first and last day", () => {
    expect(rangeLabel({ from: "2026-11-16 00:00", to: "2026-12-01 00:00" })).toBe(
      "Nov 16 - Nov 30",
    );
    expect(rangeLabel({ from: "2026-11-30 00:00", to: "2026-12-01 00:00" })).toBe("Nov 30");
  });
});

describe("RangePicker", () => {
  const renderPicker = (
    props: Partial<React.ComponentProps<typeof RangePicker<"24h" | "7d">>> = {},
  ) => {
    const onValueChange = vi.fn();
    const onRangeChange = vi.fn();
    render(
      <RangePicker
        presets={PRESETS as { value: "24h" | "7d"; label: string }[]}
        value="24h"
        onValueChange={onValueChange}
        onRangeChange={onRangeChange}
        min="2026-11-17"
        max="2026-11-30"
        {...props}
      />,
    );
    return { onValueChange, onRangeChange };
  };

  it("names the range on its button and applies a preset at once", async () => {
    const { onValueChange } = renderPicker();
    fireEvent.click(screen.getByRole("button", { name: "Range: Last 24 hours" }));
    expect(
      (await screen.findByRole("button", { name: "Last 24 hours" })).getAttribute("aria-pressed"),
    ).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Last 7 days" }));
    expect(onValueChange).toHaveBeenCalledWith("7d");
  });

  it("applies the days between the first and last picked as whole UTC days, in either order", async () => {
    const { onRangeChange } = renderPicker();
    fireEvent.click(screen.getByRole("button", { name: "Range: Last 24 hours" }));
    fireEvent.click(await screen.findByRole("button", { name: /November 24, 2026/ }));
    expect(onRangeChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /November 20, 2026/ }));
    expect(onRangeChange).toHaveBeenCalledWith({
      from: "2026-11-20 00:00",
      to: "2026-11-25 00:00",
    });
  });

  it("does not let a day without data be picked", async () => {
    renderPicker();
    fireEvent.click(screen.getByRole("button", { name: "Range: Last 24 hours" }));
    expect(
      (await screen.findByRole("button", { name: /November 10, 2026/ })).hasAttribute("disabled"),
    ).toBe(true);
  });

  it("names a picked range on its button", () => {
    renderPicker({ value: "custom", range: { from: "2026-11-20 00:00", to: "2026-11-25 00:00" } });
    expect(screen.getByRole("button", { name: "Range: Nov 20 - Nov 24" })).toBeTruthy();
  });

  it("opens on the month the range starts, so a range across months shows its days", async () => {
    render(
      <RangePicker
        presets={[
          {
            value: "24h",
            label: "Last 24 hours",
            range: { from: "2026-11-30 01:00", to: "2026-12-01 01:00" },
          },
        ]}
        value="24h"
        onValueChange={() => {}}
        onRangeChange={() => {}}
        min="2026-11-25"
        max="2026-12-01"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Range: Last 24 hours" }));
    expect(await screen.findByText("November 2026")).toBeTruthy();
    expect(screen.getByRole("button", { name: /November 27, 2026/ }).hasAttribute("disabled")).toBe(
      false,
    );
  });
});
