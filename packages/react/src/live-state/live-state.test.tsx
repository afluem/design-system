import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LiveState } from "./index.ts";

describe("LiveState", () => {
  it("counts the time since the last update and pauses as a button", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      <LiveState state="live" updatedAt={Date.now() - 12_000} onToggle={onToggle} />,
    );
    const button = screen.getByRole("button", { name: /Live, updated 1[23]s ago/ });
    expect(button.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalled();
    rerender(<LiveState state="paused" at="11-24 to 11-30" onToggle={onToggle} />);
    expect(
      screen.getByRole("button", { name: "Paused, 11-24 to 11-30" }).getAttribute("aria-pressed"),
    ).toBe("false");
  });

  it("stays a plain label without a toggle", () => {
    render(<LiveState state="stale" at="14:32:05" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Stale, 14:32:05")).toBeTruthy();
  });
});
