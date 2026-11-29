import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Segmented } from "./segmented.tsx";

const options = [
  { value: "1h", label: "1h" },
  { value: "24h", label: "24h" },
  { value: "7d", label: "7d" },
];

describe("Segmented", () => {
  it("names the group and marks the pressed choice", () => {
    render(<Segmented label="Range" value="24h" onValueChange={() => {}} options={options} />);
    expect(screen.getByRole("group", { name: "Range" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "24h" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: "7d" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("reports a new choice and stays quiet on the current one", () => {
    const onValueChange = vi.fn();
    render(<Segmented label="Range" value="24h" onValueChange={onValueChange} options={options} />);
    fireEvent.click(screen.getByRole("button", { name: "24h" }));
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "7d" }));
    expect(onValueChange).toHaveBeenCalledWith("7d");
  });
});
