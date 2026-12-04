import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Peek } from "./index.ts";

describe("Peek", () => {
  it("closes on Escape and on its close button, and keeps a closed preview out of reach", () => {
    const onClose = vi.fn();
    const { container, rerender } = render(
      <Peek open title="ole@example.com" description="Deferred" onClose={onClose}>
        <p>421 4.7.28</p>
      </Peek>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.click(screen.getByRole("button", { name: "Close the preview" }));
    expect(onClose).toHaveBeenCalledTimes(2);
    rerender(
      <Peek open={false} title="ole@example.com" onClose={onClose}>
        <p>421 4.7.28</p>
      </Peek>,
    );
    const aside = container.querySelector(".af-peek");
    expect(aside?.hasAttribute("inert")).toBe(true);
    expect(aside?.getAttribute("aria-hidden")).toBe("true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
