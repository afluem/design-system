import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AgeMatrix } from "./age-matrix.tsx";

describe("AgeMatrix", () => {
  it("writes every count, shades it by its share of the largest, and totals each row", () => {
    render(
      <AgeMatrix
        label="Messages in queue by provider and age"
        rowHeader="Provider"
        columns={["5m", "10m", "20m"]}
        rows={[
          { id: "m365", label: "Microsoft 365", values: [14, 1210, 0] },
          { id: "gmail", label: "Gmail", values: [6, 2, 1] },
        ]}
        total
      />,
    );
    const table = screen.getByRole("table", { name: "Messages in queue by provider and age" });
    const cells = [...table.querySelectorAll("td")];
    expect(cells.map((c) => c.textContent)).toEqual([
      "14",
      "1,210",
      "-",
      "1,224",
      "6",
      "2",
      "1",
      "9",
    ]);
    expect(cells[1]?.getAttribute("data-heat")).toBe("strong");
    expect(cells[0]?.getAttribute("data-heat")).toBe("some");
    expect(cells[2]?.getAttribute("data-heat")).toBe("none");
    expect(screen.getByRole("rowheader", { name: "Gmail" })).toBeTruthy();
  });
});
