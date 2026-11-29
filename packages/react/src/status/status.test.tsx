import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IconButton } from "../icon-button/icon-button.tsx";
import { Status } from "./status.tsx";

describe("Status", () => {
  it("draws the icon of its kind unless the state brings its own", () => {
    const { container, rerender } = render(<Status status="warn">Deferred</Status>);
    expect(container.querySelectorAll("svg")).toHaveLength(1);
    rerender(
      <Status status="warn" icon={<i data-testid="pause" />}>
        Paused
      </Status>,
    );
    expect(screen.getByTestId("pause")).toBeTruthy();
    expect(container.querySelectorAll("svg")).toHaveLength(0);
    expect(container.firstElementChild?.className).toBe("af-status af-status--warn");
  });
});

describe("IconButton", () => {
  it("is named by its label, not by its icon", () => {
    render(
      <IconButton label="More actions for ops@example.net">
        <svg aria-hidden="true" />
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "More actions for ops@example.net" });
    expect(button.getAttribute("type")).toBe("button");
  });
});
