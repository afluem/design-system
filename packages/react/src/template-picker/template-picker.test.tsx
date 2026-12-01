import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TemplatePicker } from "./template-picker.tsx";

const OPTIONS = [
  {
    value: "product-update" as const,
    label: "Product update",
    hint: "What shipped",
    blocks: ["logo" as const, "heading" as const, "item" as const],
  },
  { value: "blank" as const, label: "Blank", blocks: [] },
];

describe("TemplatePicker", () => {
  it("is one radio group named by its label, with the chosen card checked", () => {
    render(
      <TemplatePicker
        label="Template"
        value="product-update"
        onValueChange={() => {}}
        options={OPTIONS}
      />,
    );
    const group = screen.getByRole("group", { name: "Template" });
    const product = screen.getByRole("radio", { name: /Product update/ });
    expect(group.contains(product)).toBe(true);
    expect((product as HTMLInputElement).checked).toBe(true);
    expect((screen.getByRole("radio", { name: /Blank/ }) as HTMLInputElement).checked).toBe(false);
  });

  it("reports the card a person picks", () => {
    const onValueChange = vi.fn();
    render(
      <TemplatePicker
        label="Template"
        value="product-update"
        onValueChange={onValueChange}
        options={OPTIONS}
      />,
    );
    fireEvent.click(screen.getByRole("radio", { name: /Blank/ }));
    expect(onValueChange).toHaveBeenCalledWith("blank");
  });

  it("draws one mark per block and a blank page for none", () => {
    const { container } = render(
      <TemplatePicker label="Template" value="blank" onValueChange={() => {}} options={OPTIONS} />,
    );
    const thumbs = container.querySelectorAll(".af-template-thumb");
    expect(thumbs[0]?.querySelectorAll("[data-block]").length).toBe(3);
    expect(thumbs[1]?.classList.contains("af-template-thumb--blank")).toBe(true);
  });
});
