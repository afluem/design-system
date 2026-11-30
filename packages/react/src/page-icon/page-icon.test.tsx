import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageIcon, pageIconNames } from "./page-icon.tsx";

describe("PageIcon", () => {
  it("is decoration beside its label and an image when it carries the name", () => {
    const { container, rerender } = render(<PageIcon name="envelope" />);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.queryByRole("img")).toBeNull();

    rerender(<PageIcon name="envelope" label="Messages" />);
    expect(screen.getByRole("img", { name: "Messages" }).hasAttribute("aria-hidden")).toBe(false);
  });

  it("draws one stroke behind a mask of its own, and a dot only where the drawing has one", () => {
    const { container } = render(
      <>
        <PageIcon name="house" />
        <PageIcon name="envelope" />
      </>,
    );
    const masks = [...container.querySelectorAll("mask")].map((mask) => mask.id);
    expect(new Set(masks).size).toBe(2);
    const strokes = [...container.querySelectorAll("svg > path")];
    expect(strokes.map((stroke) => stroke.getAttribute("mask"))).toEqual(
      masks.map((id) => `url(#${id})`),
    );
    expect(container.querySelectorAll(".af-page-icon-dot").length).toBe(1);
  });

  it("has a drawing for every name", () => {
    const { container } = render(
      <div>
        {pageIconNames.map((name) => (
          <PageIcon key={name} name={name} />
        ))}
      </div>,
    );
    expect(container.querySelectorAll("svg > path[d^='M']").length).toBe(pageIconNames.length);
  });
});
