import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("maps variant and size to af-button classes", () => {
    render(
      <Button variant="primary" size="sm">
        Approve
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Approve" });
    expect(button.className).toBe("af-button af-button--primary af-button--sm");
    expect(button.getAttribute("type")).toBe("button");
  });

  it("renders a link through render and keeps the classes", () => {
    render(
      <Button variant="ghost" render={<a href="/journeys" />}>
        All journeys
      </Button>,
    );
    const link = screen.getByRole("link", { name: "All journeys" });
    expect(link.getAttribute("href")).toBe("/journeys");
    expect(link.className).toContain("af-button--ghost");
  });

  it("disables and marks busy while loading", () => {
    render(<Button loading>Save name</Button>);
    const button = screen.getByRole("button", { name: "Save name" });
    expect(button.hasAttribute("disabled")).toBe(true);
    expect(button.getAttribute("aria-busy")).toBe("true");
  });

  it("merges a className function with the state", () => {
    render(
      <Button
        className={(state) => (state.variant === "danger" ? "extra" : undefined)}
        variant="danger"
      >
        Remove
      </Button>,
    );
    expect(screen.getByRole("button").className).toBe("af-button af-button--danger extra");
  });
});
