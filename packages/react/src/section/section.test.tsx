import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Section } from "./index.ts";

describe("Section", () => {
  it("titles its content with an h2, a line and a fact at the right", () => {
    render(
      <Section title="transactional" description="Sends for prod-billing" aside="10,032 sent, 24h">
        <p>rows</p>
      </Section>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "transactional" })).toBeTruthy();
    expect(document.querySelector(".af-section-aside")?.textContent).toBe("10,032 sent, 24h");
    expect(screen.getByText("rows")).toBeTruthy();
  });
});
