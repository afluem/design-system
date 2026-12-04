import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Metric, Metrics } from "./metric.tsx";

describe("Metric", () => {
  it("is a pressed button when it picks what the page below shows", async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(
      <Metrics columns={5}>
        <Metric label="Sent" value="38,005" selected onSelect={() => undefined} />
        <Metric label="Delivered rate" value="98.4" unit="%" onSelect={onSelect} />
      </Metrics>,
    );
    const sent = screen.getByRole("button", { name: /Sent/ });
    expect(sent.getAttribute("aria-pressed")).toBe("true");
    expect(sent.className).toContain("af-metric--current");
    const rate = screen.getByRole("button", { name: /Delivered rate/ });
    expect(rate.getAttribute("aria-pressed")).toBe("false");
    await user.click(rate);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(sent.parentElement?.style.getPropertyValue("--af-metrics-columns")).toBe("5");
  });

  it("keeps the row between one and six columns", () => {
    const { container } = render(<Metrics columns={9} />);
    const row = container.firstElementChild as HTMLElement;
    expect(row.style.getPropertyValue("--af-metrics-columns")).toBe("6");
  });
});
