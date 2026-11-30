import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { parseUtcMinute, RangePicker } from "./range-picker.tsx";

const PRESETS = [
  { value: "24h", label: "24h" },
  { value: "7d", label: "7d" },
];

describe("parseUtcMinute", () => {
  it("reads a real UTC minute and refuses anything else", () => {
    expect(parseUtcMinute("2026-11-24 06:00")).toBe(Date.UTC(2026, 10, 24, 6, 0));
    expect(parseUtcMinute("2026-02-30 06:00")).toBeNull();
    expect(parseUtcMinute("2026-11-24 24:00")).toBeNull();
    expect(parseUtcMinute("24/11/2026 06:00")).toBeNull();
  });
});

describe("RangePicker", () => {
  it("applies a preset at once", () => {
    const onValueChange = vi.fn();
    render(
      <RangePicker
        presets={PRESETS}
        value="24h"
        onValueChange={onValueChange}
        onRangeChange={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "7d" }));
    expect(onValueChange).toHaveBeenCalledWith("7d");
  });

  it("checks the custom range before applying it, then names it on its button", async () => {
    const onRangeChange = vi.fn();
    const { rerender } = render(
      <RangePicker
        presets={PRESETS}
        value="24h"
        onValueChange={() => {}}
        onRangeChange={onRangeChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Custom" }));
    fireEvent.change(await screen.findByLabelText("From"), {
      target: { value: "2026-11-30 14:00" },
    });
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "2026-11-24 06:00" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply range" }));
    expect(screen.getByText("Ends before it starts.")).toBeTruthy();
    expect(onRangeChange).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("From"), { target: { value: "2026-11-24 06:00" } });
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "2026-11-30 14:00" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply range" }));
    expect(onRangeChange).toHaveBeenCalledWith({
      from: "2026-11-24 06:00",
      to: "2026-11-30 14:00",
    });
    rerender(
      <RangePicker
        presets={PRESETS}
        value="custom"
        range={{ from: "2026-11-24 06:00", to: "2026-11-30 14:00" }}
        onValueChange={() => {}}
        onRangeChange={onRangeChange}
      />,
    );
    const custom = screen.getByRole("button", { name: "11-24 06:00 to 11-30 14:00" });
    expect(custom.getAttribute("aria-pressed")).toBe("true");
  });
});
