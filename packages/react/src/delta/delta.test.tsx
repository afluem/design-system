import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Delta } from "./delta.tsx";

describe("Delta", () => {
  it("colors a change by whether it is good for the metric, and says its direction", () => {
    const { container, rerender } = render(<Delta value={-0.3} unit="pt" better="up" />);
    const span = () => container.firstElementChild as HTMLElement;
    expect(span().className).toBe("af-delta af-delta--fail");
    expect(span().textContent).toBe("Down 0.3 pt");
    rerender(<Delta value={0.7} unit="pt" better="down" />);
    expect(span().className).toBe("af-delta af-delta--fail");
    rerender(<Delta value={-0.2} unit="pt" better="down" />);
    expect(span().className).toBe("af-delta af-delta--ok");
    rerender(<Delta value={-1.7} unit="%" />);
    expect(span().className).toBe("af-delta af-delta--flat");
    expect(span().textContent).toBe("Down 1.7%");
  });

  it("reads a change that rounds to zero as no change", () => {
    const { container } = render(<Delta value={0.04} unit="pt" better="up" />);
    expect(container.firstElementChild?.className).toBe("af-delta af-delta--flat");
    expect(container.textContent).toBe("No change 0.0 pt");
  });

  it("drops the ground of a quiet change only when it is neither good nor bad", () => {
    const { container, rerender } = render(<Delta value={0} unit="pt" better="up" quiet />);
    expect(container.firstElementChild?.className).toBe("af-delta af-delta--flat af-delta--quiet");
    rerender(<Delta value={-0.3} unit="pt" better="up" quiet />);
    expect(container.firstElementChild?.className).toBe("af-delta af-delta--fail af-delta--quiet");
  });
});
