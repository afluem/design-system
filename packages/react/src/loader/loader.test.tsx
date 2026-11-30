import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Loader, Refreshing } from "./loader.tsx";

describe("Loader", () => {
  it("announces its label as a status and keeps the mark out of the accessibility tree", () => {
    const { container } = render(<Loader label="Refreshing overview" />);
    expect(screen.getByRole("status").textContent).toBe("Refreshing overview");
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("masks the brush with a mask of its own on each instance", () => {
    const { container } = render(
      <>
        <Loader label="One" />
        <Loader label="Two" />
      </>,
    );
    const masks = [...container.querySelectorAll("mask")].map((mask) => mask.id);
    expect(new Set(masks).size).toBe(2);
    const brushes = [...container.querySelectorAll(".af-loader-brush")];
    expect(brushes.map((brush) => brush.getAttribute("mask"))).toEqual(
      masks.map((id) => `url(#${id})`),
    );
  });
});

describe("Refreshing", () => {
  it("marks the content busy and shows the loader only while busy", () => {
    const { container, rerender } = render(
      <Refreshing busy label="Refreshing overview">
        <p>18,402</p>
      </Refreshing>,
    );
    expect(container.firstElementChild?.getAttribute("aria-busy")).toBe("true");
    expect(screen.getByRole("status").textContent).toBe("Refreshing overview");
    expect(screen.getByText("18,402")).toBeTruthy();

    rerender(
      <Refreshing busy={false} label="Refreshing overview">
        <p>18,402</p>
      </Refreshing>,
    );
    expect(container.firstElementChild?.hasAttribute("aria-busy")).toBe(false);
    expect(screen.queryByRole("status")).toBeNull();
  });
});
