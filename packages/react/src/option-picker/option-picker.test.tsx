import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { DefinitionBar, DefinitionItem } from "../definition-bar/index.ts";
import { OptionPicker, type PickerOption } from "./index.ts";

const METRICS: PickerOption[] = [
  { value: "sent", label: "Sent", group: "Volume" },
  { value: "delivered", label: "Delivered", group: "Volume" },
  { value: "returned", label: "Returned", group: "Volume" },
  { value: "delivered_rate", label: "Delivered rate", group: "Rates", hint: "%" },
  { value: "returned_rate", label: "Returned rate", group: "Rates", hint: "%" },
  { value: "latency_p50", label: "Time to deliver, p50", group: "Time to deliver", hint: "s" },
  { value: "latency_p95", label: "Time to deliver, p95", group: "Time to deliver", hint: "s" },
  { value: "attempts_1", label: "Delivered in 1 attempt", group: "Attempts" },
];

function Picker({ start = ["sent"], min = 1 }: { start?: string[]; min?: number }) {
  const [value, setValue] = useState(start);
  return (
    <DefinitionBar label="Report definition">
      <OptionPicker
        label="Metrics"
        trigger={<DefinitionItem label="Metrics" value={value.join(", ")} />}
        options={METRICS}
        value={value}
        onValueChange={setValue}
        min={min}
      />
    </DefinitionBar>
  );
}

describe("OptionPicker", () => {
  it("opens on its search, groups the options and counts what each group has chosen", async () => {
    const user = userEvent.setup();
    render(<Picker start={["sent", "delivered_rate"]} />);
    expect(screen.getByRole("group", { name: "Report definition" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Metrics/ }));
    const search = await screen.findByRole("combobox", { name: "Search metrics" });
    expect(document.activeElement).toBe(search);
    expect(search.getAttribute("placeholder")).toBe("Search 8 metrics");
    const rates = screen.getByRole("group", { name: "Rates" });
    expect(rates.textContent).toContain("1 of 2");
    expect(
      within(rates)
        .getByRole("option", { name: /Delivered rate/ })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(screen.getByText("2 selected")).toBeTruthy();
  });

  it("narrows to what the search matches and toggles the highlighted option with Enter", async () => {
    const user = userEvent.setup();
    render(<Picker />);
    await user.click(screen.getByRole("button", { name: /Metrics/ }));
    const search = await screen.findByRole("combobox", { name: "Search metrics" });
    await user.type(search, "time");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
      "Time to deliver, p50s",
      "Time to deliver, p95s",
    ]);
    await user.keyboard("{ArrowDown}{Enter}");
    expect(screen.getByRole("button", { name: /Metrics/ }).textContent).toContain(
      "sent, latency_p95",
    );
    expect(screen.getByRole("listbox", { name: "Metrics" })).toBeTruthy();
    await user.clear(search);
    await user.type(search, "zzz");
    expect(screen.getByText("No metrics match.")).toBeTruthy();
  });

  it("keeps the last value a report needs", async () => {
    const user = userEvent.setup();
    render(<Picker />);
    await user.click(screen.getByRole("button", { name: /Metrics/ }));
    const sent = await screen.findByRole("option", { name: "Sent" });
    expect(sent.getAttribute("aria-disabled")).toBe("true");
    await user.click(sent);
    expect(sent.getAttribute("aria-selected")).toBe("true");
    await user.click(screen.getByRole("option", { name: "Delivered" }));
    expect(sent.getAttribute("aria-disabled")).toBeNull();
    await user.click(sent);
    expect(screen.getByRole("button", { name: /Metrics/ }).textContent).toContain("delivered");
  });
});
