import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RankedBars } from "./index.ts";

describe("RankedBars", () => {
  it("lists each row with its bar, the previous period marked and the number written", () => {
    const { container } = render(
      <RankedBars
        label="Sent by provider"
        rows={[
          { label: "Gmail", value: 1, previous: 0.92, display: "256,736", delta: "+8.7%" },
          { label: "mail.example.com", value: 1.4, display: "117,417", mono: true },
        ]}
      />,
    );
    const list = screen.getByRole("list", { name: "Sent by provider" });
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(2);
    expect(rows[0]?.textContent).toBe("Gmail256,736+8.7%");
    const marks = container.querySelectorAll<HTMLElement>(".af-ranked-previous");
    expect(marks).toHaveLength(1);
    expect(marks[0]?.style.left).toBe("92%");
    const fills = list.querySelectorAll<HTMLElement>(".af-row-share-fill");
    expect(fills[1]?.style.width).toBe("100%");
    expect(fills[0]?.hasAttribute("data-tone")).toBe(false);
    expect(rows[1]?.querySelector(".af-ranked-label")?.className).toContain("af-mono");
  });

  it("names its columns over the rows without counting them as rows", () => {
    render(
      <RankedBars
        label="Messages by sending source"
        head={{ label: "Sending source", value: "Messages", delta: "Pass" }}
        rows={[{ label: "SendGrid", value: 1, display: "29,448", delta: "62.0%" }]}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(1);
    expect(items[0]?.textContent).toBe("SendGrid29,44862.0%");
    expect(screen.getByText("Sending source").closest("li")?.getAttribute("aria-hidden")).toBe(
      "true",
    );
  });

  it("fills its bars in a status color only when asked", () => {
    const { container } = render(
      <RankedBars
        label="Returned by provider"
        tone="fail"
        rows={[{ label: "Gmail", value: 1, display: "12" }]}
      />,
    );
    expect(container.querySelector(".af-row-share-fill")?.getAttribute("data-tone")).toBe("fail");
  });
});
