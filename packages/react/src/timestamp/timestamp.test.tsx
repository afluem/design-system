import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { relativeTime, Timestamp } from "./index.ts";

describe("Timestamp", () => {
  it("prints the UTC time by default inside a machine-readable time", () => {
    render(<Timestamp value="2026-12-04T21:52:58Z" now={Date.parse("2026-12-04T22:00:00Z")} />);
    const time = screen.getByText("21:52:58");
    expect(time.tagName).toBe("TIME");
    expect(time.getAttribute("dateTime")).toBe("2026-12-04T21:52:58Z");
  });

  it("says how long ago or how soon in the largest unit that reads well", () => {
    const now = Date.parse("2026-12-04T22:00:00Z");
    expect(relativeTime(now - 12_000, now)).toBe("12s ago");
    expect(relativeTime(now - 4 * 60_000, now)).toBe("4 min ago");
    expect(relativeTime(now - (4 * 3600 + 17 * 60) * 1000, now)).toBe("4h 17m ago");
    expect(relativeTime(now + 3 * 86_400_000, now)).toBe("in 3 d");
  });

  it("renders a plain time with the same lines in its title, for a time inside a link", () => {
    render(
      <a href="/m/1">
        <Timestamp plain value="2026-12-04T21:52:58Z" now={Date.parse("2026-12-04T22:00:00Z")} />
      </a>,
    );
    expect(screen.queryByRole("button")).toBeNull();
    const time = screen.getByText("21:52:58");
    expect(time.tagName).toBe("TIME");
    const [utc, , ago] = time.getAttribute("title")?.split("\n") ?? [];
    expect(utc).toMatch(/^Dec 4, 2026, 9:52:58\sPM UTC$/);
    expect(ago).toBe("7 min ago");
  });
});
