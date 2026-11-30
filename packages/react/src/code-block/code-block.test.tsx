import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CodeBlock } from "./code-block.tsx";

const code = "HTTP/1.1 503 Service Unavailable\nRetry-After: 120";

describe("CodeBlock", () => {
  it("names the block by its title", () => {
    render(<CodeBlock title="Response" code={code} />);
    expect(screen.getByRole("figure", { name: "Response" })).toBeTruthy();
  });

  it("copies the code exactly as written", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    render(<CodeBlock title="Response" code={code} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Response" }));
    });
    expect(writeText).toHaveBeenCalledWith(code);
  });

  it("leaves the copy button out when asked", () => {
    render(<CodeBlock title="Response" code={code} copy={false} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
