import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SecretDialog } from "./secret-dialog.tsx";

const setup = () => {
  const onOpenChange = vi.fn();
  const writeText = vi.fn(() => Promise.resolve());
  render(
    <SecretDialog
      open
      onOpenChange={onOpenChange}
      title="API key prod-billing created"
      secret="afl_live_7Qm2Vx9K"
      writeText={writeText}
    />,
  );
  return { onOpenChange, writeText, user: userEvent.setup() };
};

describe("SecretDialog", () => {
  it("opens with the focus on Copy key, the one thing to do", async () => {
    setup();
    const copy = await screen.findByRole("button", { name: "Copy key" });
    await waitFor(() => expect(document.activeElement).toBe(copy));
  });

  it("does not close on Escape", async () => {
    const { onOpenChange, user } = setup();
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  it("asks once before closing when nothing was copied", async () => {
    const { onOpenChange, user } = setup();
    await user.click(await screen.findByRole("button", { name: "Done" }));
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(screen.getByText(/Close without copying\?/)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Close anyway" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("closes on Done after the key was copied", async () => {
    const { onOpenChange, writeText, user } = setup();
    await user.click(await screen.findByRole("button", { name: "Copy key" }));
    expect(writeText).toHaveBeenCalledWith("afl_live_7Qm2Vx9K");
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy());
    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("says so and selects the key when the clipboard is not available", async () => {
    const onOpenChange = vi.fn();
    render(
      <SecretDialog
        open
        onOpenChange={onOpenChange}
        title="API key created"
        secret="afl_live_7Qm2Vx9K"
        writeText={() => Promise.reject(new Error("no clipboard"))}
      />,
    );
    await userEvent.click(await screen.findByRole("button", { name: "Copy key" }));
    await waitFor(() => expect(screen.getByText(/Copy failed/)).toBeTruthy());
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("asks again for a new secret shown in the same dialog", async () => {
    const onOpenChange = vi.fn();
    const writeText = vi.fn(() => Promise.resolve());
    const props = { open: true, onOpenChange, title: "API key created", writeText };
    const { rerender } = render(<SecretDialog {...props} secret="afl_live_one" />);
    await userEvent.click(await screen.findByRole("button", { name: "Copy key" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy());
    rerender(<SecretDialog {...props} secret="afl_live_two" />);
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Go back" }));
  });

  it("names the value it shows in the copy button and the warning", async () => {
    render(
      <SecretDialog
        open
        onOpenChange={vi.fn()}
        title="SMTP credential crm-sync created"
        secret="Vq7mR2xK9t"
        noun="password"
      />,
    );
    await screen.findByRole("button", { name: "Copy password" });
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(
      screen.getByText("Close without copying? You will not see this password again."),
    ).toBeTruthy();
  });
});
