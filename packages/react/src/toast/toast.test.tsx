import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ToastProvider, useToast } from "./toast.tsx";

function Remove({ undo }: { undo: () => void }) {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast.add({ title: "Removed mia@example.org", undo })}>
      remove
    </button>
  );
}

describe("toast", () => {
  it("runs Undo once and closes", async () => {
    const undo = vi.fn();
    render(
      <ToastProvider>
        <Remove undo={undo} />
      </ToastProvider>,
    );
    await userEvent.click(screen.getByText("remove"));
    await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
    expect(undo).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => expect(screen.queryByRole("button", { name: "Undo" })).toBeNull());
  });
});
