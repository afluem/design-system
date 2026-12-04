import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { KeyValue } from "./index.ts";

describe("KeyValue", () => {
  it("makes an item copyable, with its own value when the item names one", async () => {
    const write = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: write },
      configurable: true,
    });
    render(
      <KeyValue
        items={[
          { label: "Id", value: "msg_01", mono: true, copy: true },
          { label: "Host", value: <b>bounce.example.com</b>, copy: "bounce.example.com" },
          { label: "Size", value: "42 KB" },
        ]}
      />,
    );
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(2);
    await act(async () => fireEvent.click(buttons[0] as HTMLElement));
    await act(async () => fireEvent.click(buttons[1] as HTMLElement));
    expect(write.mock.calls).toEqual([["msg_01"], ["bounce.example.com"]]);
  });
});
