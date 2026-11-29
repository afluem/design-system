import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button.tsx";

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

  it("ignores presses and stays focusable while loading", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save name
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save name" });
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(button.getAttribute("aria-busy")).toBe("true");
    button.focus();
    expect(document.activeElement).toBe(button);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("keeps a disabled link a link and stops it from navigating", () => {
    const onClick = vi.fn();
    render(
      <Button disabled render={<a href="/journeys" />} onClick={onClick}>
        All journeys
      </Button>,
    );
    const link = screen.getByRole("link", { name: "All journeys" });
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(fireEvent.click(link)).toBe(false);
    expect(onClick).not.toHaveBeenCalled();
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
