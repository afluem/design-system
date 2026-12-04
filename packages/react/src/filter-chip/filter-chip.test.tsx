import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { OptionPicker } from "../option-picker/index.ts";
import { FilterChip } from "./index.ts";

const PROVIDERS = [
  { value: "gmail", label: "Gmail" },
  { value: "yahoo", label: "Yahoo" },
];

function Chip({ onRemove }: { onRemove: () => void }) {
  const [value, setValue] = useState(["gmail"]);
  const names = value.map((v) => PROVIDERS.find((p) => p.value === v)?.label).join(", ");
  return (
    <FilterChip
      label="Provider"
      value={names}
      onRemove={onRemove}
      edit={(body) => (
        <OptionPicker
          label="Provider"
          trigger={body}
          options={PROVIDERS}
          value={value}
          onValueChange={setValue}
        />
      )}
    />
  );
}

describe("FilterChip", () => {
  it("opens the values of an applied filter from its body and keeps its remove button", async () => {
    const onRemove = vi.fn();
    const user = userEvent.setup();
    render(<Chip onRemove={onRemove} />);
    const body = screen.getByRole("button", { name: "Provider is Gmail" });
    await user.click(body);
    await user.click(await screen.findByRole("option", { name: "Yahoo" }));
    expect(body.textContent).toBe("Provider is Gmail, Yahoo");
    await user.keyboard("{Escape}");
    await user.click(screen.getByRole("button", { name: "Remove Provider filter" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("writes an applied filter as text when it has nothing to open", () => {
    render(<FilterChip label="Status" value="Deferred" onRemove={() => undefined} />);
    expect(screen.queryByRole("button", { name: /Status is/ })).toBeNull();
    expect(screen.getByText("Deferred", { exact: false }).textContent).toContain(
      "Status is Deferred",
    );
  });
});
