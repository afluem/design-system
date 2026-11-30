import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InTransit } from "./in-transit.tsx";

describe("InTransit", () => {
  it("announces what is on its way once, as a status", () => {
    render(<InTransit label="Sending to ops@example.org" stage="EHLO mail.example.com" />);
    expect(screen.getByRole("status").textContent).toBe("Sending to ops@example.org");
  });

  it("keeps the moving band and the stage out of the accessibility tree", () => {
    const { container } = render(<InTransit label="Sending" stage="RCPT TO" />);
    expect(container.querySelector(".af-airmail--moving")?.getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(screen.getByText("RCPT TO").getAttribute("aria-hidden")).toBe("true");
  });
});
