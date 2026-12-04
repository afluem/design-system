import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Alert } from "./index.ts";

describe("Alert", () => {
  it("puts one action at the end beside the fact", () => {
    render(
      <Alert
        tone="warn"
        title="Mail is leaving, except to Microsoft 365."
        action={<a href="/queues">Open queue</a>}
      >
        45 messages wait for it.
      </Alert>,
    );
    const alert = screen.getByRole("status");
    expect(alert.className).toBe("af-alert af-alert--warn af-alert--action");
    expect(alert.querySelector(".af-alert-action a")?.textContent).toBe("Open queue");
  });

  it("has no action column without one", () => {
    render(<Alert title="Checked." />);
    expect(screen.getByRole("status").className).toBe("af-alert");
  });
});
