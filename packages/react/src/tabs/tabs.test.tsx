import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tabs } from "./index.ts";

describe("Tabs", () => {
  it("colors a count that needs attention and hides an empty one", () => {
    render(
      <Tabs
        label="DMARC result"
        current="noncompliant"
        tabs={[
          { id: "compliant", label: "Compliant", href: "?tab=compliant", count: 7 },
          {
            id: "noncompliant",
            label: "Non-compliant",
            href: "?tab=noncompliant",
            count: 3,
            tone: "warn",
          },
          { id: "threat", label: "Threat", href: "?tab=threat", count: 2, tone: "fail" },
          { id: "forwarded", label: "Forwarded", href: "?tab=forwarded", count: 0 },
        ]}
      />,
    );
    const counts = [...document.querySelectorAll(".af-count")];
    expect(counts.map((c) => [c.textContent, c.getAttribute("data-tone")])).toEqual([
      ["7", null],
      ["3", "warn"],
      ["2", "fail"],
    ]);
    expect(screen.getByRole("link", { name: /Non-compliant/ }).getAttribute("aria-current")).toBe(
      "page",
    );
  });
});
