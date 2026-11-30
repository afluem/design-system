import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Receipt } from "./receipt.tsx";

const lines = [
  { from: "C" as const, text: "connect 203.0.113.26:25", ms: 24.1 },
  { from: "S" as const, text: "421 4.7.0 Too many connections", ms: 18.4 },
  { from: "C" as const, text: "QUIT" },
];

describe("Receipt", () => {
  it("names the session for assistive technology", () => {
    render(<Receipt title="Attempt 3" target="mx1.example.net:25" lines={lines} />);
    expect(screen.getByRole("figure", { name: "Attempt 3 for mx1.example.net:25" })).toBeTruthy();
  });

  it("puts every timing in one column and sums them under a rule", () => {
    const { container } = render(<Receipt target="mx1.example.net:25" lines={lines} />);
    const rows = (container.querySelector("pre")?.textContent ?? "").split("\n");
    const timed = rows.filter((row) => row.endsWith("ms"));
    expect(new Set(timed.map((row) => row.length)).size).toBe(1);
    expect(rows.at(-1)?.trim()).toBe("42.5ms");
    expect(rows.at(-1)?.length).toBe(timed[0]?.length);
    expect(rows.at(-2)?.trim()).toMatch(/^-+$/);
  });

  it("prints no total when asked not to or when no step was timed", () => {
    const { container, rerender } = render(<Receipt target="x" lines={lines} total={false} />);
    expect(container.querySelector(".af-receipt-total")).toBeNull();
    rerender(<Receipt target="x" lines={[{ from: "C", text: "QUIT" }]} />);
    expect(container.querySelector(".af-receipt-total")).toBeNull();
  });
});
