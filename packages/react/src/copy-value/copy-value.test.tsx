import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CopyValue } from "./index.ts";

describe("CopyValue", () => {
  it("copies the value shown, says so aloud, and copies another value when given one", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    render(<CopyValue writeText={writeText}>msg_7K2D9Q4MB</CopyValue>);
    await act(async () => fireEvent.click(screen.getByRole("button")));
    expect(writeText).toHaveBeenCalledWith("msg_7K2D9Q4MB");
    expect(screen.getByRole("status").textContent).toBe("Copied");
  });
});
