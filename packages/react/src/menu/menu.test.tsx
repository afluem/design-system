import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Identity } from "../avatar/identity.tsx";
import { IconButton } from "../icon-button/icon-button.tsx";
import { keyLabels } from "../shortcuts/keys.ts";
import { Menu } from "./index.ts";

const menu = (onRevoke = vi.fn()) => (
  <Menu.Root>
    <Menu.Trigger render={<IconButton label="More actions for prod-billing">...</IconButton>} />
    <Menu.Popup>
      <Menu.Item>Roll key</Menu.Item>
      <Menu.Separator />
      <Menu.Item variant="danger" onClick={onRevoke}>
        Revoke key
      </Menu.Item>
    </Menu.Popup>
  </Menu.Root>
);

describe("Menu", () => {
  it("opens from its trigger and runs the chosen action", async () => {
    const onRevoke = vi.fn();
    const user = userEvent.setup();
    render(menu(onRevoke));
    expect(screen.queryByRole("menu")).toBeNull();
    await user.click(screen.getByRole("button", { name: "More actions for prod-billing" }));
    const revoke = await screen.findByRole("menuitem", { name: "Revoke key" });
    expect(revoke.className).toBe("af-menu-item af-menu-item--danger");
    await user.click(revoke);
    expect(onRevoke).toHaveBeenCalledTimes(1);
  });

  it("closes on Escape and hands the focus back to the trigger", async () => {
    const user = userEvent.setup();
    render(menu());
    const trigger = screen.getByRole("button", { name: "More actions for prod-billing" });
    await user.click(trigger);
    await screen.findByRole("menu");
    await user.keyboard("{Escape}");
    await vi.waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(document.activeElement).toBe(trigger);
  });
});

describe("Menu.RadioItem", () => {
  it("checks the chosen item and gives each its second line", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    render(
      <Menu.Root>
        <Menu.Trigger render={<IconButton label="Dataset">...</IconButton>} />
        <Menu.Popup>
          <Menu.RadioGroup value="deliveries" onValueChange={onValueChange}>
            <Menu.RadioItem value="deliveries">
              <Menu.ItemText label="Deliveries" description="Provider, Sending domain" />
            </Menu.RadioItem>
            <Menu.RadioItem value="dmarc" disabled>
              <Menu.ItemText label="DMARC reports" description="Counts by day" />
            </Menu.RadioItem>
            <Menu.RadioItem value="replies">
              <Menu.ItemText label="Replies" />
            </Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Popup>
      </Menu.Root>,
    );
    await user.click(screen.getByRole("button", { name: "Dataset" }));
    const deliveries = await screen.findByRole("menuitemradio", { name: /Deliveries/ });
    expect(deliveries.getAttribute("aria-checked")).toBe("true");
    expect(deliveries.querySelector(".af-menu-item-check svg")).toBeTruthy();
    expect(deliveries.querySelector(".af-menu-item-text small")?.textContent).toBe(
      "Provider, Sending domain",
    );
    const replies = screen.getByRole("menuitemradio", { name: "Replies" });
    expect(replies.querySelector(".af-menu-item-check")).toBeNull();
    await user.click(screen.getByRole("menuitemradio", { name: /DMARC reports/ }));
    expect(onValueChange).not.toHaveBeenCalled();
    await user.click(replies);
    expect(onValueChange.mock.calls[0]?.[0]).toBe("replies");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("stays open on a choice when closeOnClick is false", async () => {
    const user = userEvent.setup();
    render(
      <Menu.Root>
        <Menu.Trigger render={<IconButton label="Columns">...</IconButton>} />
        <Menu.Popup>
          <Menu.RadioGroup defaultValue="day">
            <Menu.RadioItem value="day">Day</Menu.RadioItem>
            <Menu.RadioItem value="week" closeOnClick={false}>
              Week
            </Menu.RadioItem>
          </Menu.RadioGroup>
        </Menu.Popup>
      </Menu.Root>,
    );
    await user.click(screen.getByRole("button", { name: "Columns" }));
    await user.click(await screen.findByRole("menuitemradio", { name: "Week" }));
    expect(screen.getByRole("menu")).toBeTruthy();
  });
});

describe("Identity", () => {
  it("says the name once", () => {
    render(<Identity name="Ana Souza" detail="ana@acme.example" />);
    expect(screen.getAllByText("Ana Souza")).toHaveLength(1);
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getByText("ana@acme.example").closest(".af-mono")).toBeNull();
  });
});

describe("keyLabels", () => {
  it("writes Escape the way a keycap does", () => {
    expect(keyLabels("escape", false)).toEqual(["Esc"]);
  });
});
