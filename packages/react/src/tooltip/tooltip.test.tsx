import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../button/button.tsx";
import { Tooltip } from "./tooltip.tsx";

describe("Tooltip", () => {
  it("shows its sentence when the control takes the keyboard focus", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Sends one message to your own address.">
        <Button>Send test</Button>
      </Tooltip>,
    );
    expect(screen.queryByText("Sends one message to your own address.")).toBeNull();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Send test" }));
    expect(await screen.findByText("Sends one message to your own address.")).toBeTruthy();
  });

  it("gives a disabled button its reason as a description, reachable by keyboard", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(
      <Tooltip content="You can edit, not approve. Ask Tiago Ferraz or Ana Souza." describe>
        <Button variant="primary" disabled focusableWhenDisabled onClick={onClick}>
          Approve version 3
        </Button>
      </Tooltip>,
    );
    const button = screen.getByRole("button", { name: "Approve version 3" });
    const description = document.getElementById(button.getAttribute("aria-describedby") ?? "");
    expect(description?.textContent).toBe(
      "You can edit, not approve. Ask Tiago Ferraz or Ana Souza.",
    );
    await user.tab();
    expect(document.activeElement).toBe(button);
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
