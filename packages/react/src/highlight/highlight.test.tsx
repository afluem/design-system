import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Highlight } from "./index.ts";

describe("Highlight", () => {
  it("marks the first match ignoring case, and leaves the text alone without one", () => {
    const { container, rerender } = render(<Highlight text="Invoice 2026-4133" query="INVOICE" />);
    expect(container.querySelector("mark")?.textContent).toBe("Invoice");
    expect(container.textContent).toBe("Invoice 2026-4133");
    rerender(<Highlight text="Payment received" query="invoice" />);
    expect(container.querySelector("mark")).toBeNull();
  });
});
