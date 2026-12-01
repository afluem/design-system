import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LinkProvider } from "../link/link.tsx";
import { LoadMore } from "./load-more.tsx";

describe("LoadMore", () => {
  it("says how many rows are shown of how many, as a status", () => {
    render(<LoadMore shown={25} total={18402} onLoadMore={() => {}} />);
    expect(screen.getByRole("status").textContent).toBe("25 of 18,402");
  });

  it("names the button for the rows it adds, never more than are left", () => {
    const { rerender } = render(<LoadMore shown={25} total={18402} onLoadMore={() => {}} />);
    expect(screen.getByRole("button", { name: "Load 25 more" })).toBeTruthy();
    rerender(<LoadMore shown={1200} total={1204} onLoadMore={() => {}} />);
    expect(screen.getByRole("button", { name: "Load 4 more" })).toBeTruthy();
  });

  it("drops the button once every row is shown", () => {
    render(<LoadMore shown={6} total={6} onLoadMore={() => {}} />);
    expect(screen.getByRole("status").textContent).toBe("6 of 6");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("reads a capped total as a lower bound and keeps adding rows past it", () => {
    const { rerender } = render(
      <LoadMore shown={25} total={10000} totalCapped onLoadMore={() => {}} />,
    );
    expect(screen.getByRole("status").textContent).toBe("25 of 10,000+");
    rerender(<LoadMore shown={10025} total={10000} totalCapped onLoadMore={() => {}} />);
    expect(screen.getByRole("status").textContent).toBe("10,025 of 10,000+");
    expect(screen.getByRole("button", { name: "Load 25 more" })).toBeTruthy();
  });

  it("calls onLoadMore when there is no URL", () => {
    const onLoadMore = vi.fn();
    render(<LoadMore shown={25} total={100} onLoadMore={onLoadMore} />);
    fireEvent.click(screen.getByRole("button", { name: "Load 25 more" }));
    expect(onLoadMore).toHaveBeenCalledOnce();
  });

  it("links to the longer list through the LinkProvider", () => {
    render(
      <LinkProvider render={(props) => <a {...props} data-router="" />}>
        <LoadMore shown={25} total={100} href="?page=2" />
      </LinkProvider>,
    );
    const more = screen.getByRole("link", { name: "Load 25 more" });
    expect(more.getAttribute("href")).toBe("?page=2");
    expect(more.hasAttribute("data-router")).toBe(true);
  });

  it("keeps the label while loading and ignores presses", () => {
    const onLoadMore = vi.fn();
    render(<LoadMore shown={25} total={100} href="?page=2" loading onLoadMore={onLoadMore} />);
    const more = screen.getByRole("button", { name: "Load 25 more" });
    expect(more.getAttribute("aria-busy")).toBe("true");
    fireEvent.click(more);
    expect(onLoadMore).not.toHaveBeenCalled();
  });

  it("keeps the keys hint out of the accessibility tree", () => {
    const { container } = render(
      <LoadMore shown={25} total={100} onLoadMore={() => {}} keysHint />,
    );
    const hint = container.querySelector(".af-list-keys");
    expect(hint?.getAttribute("aria-hidden")).toBe("true");
    expect(hint?.textContent).toBe("JKmoveEnteropen");
  });
});
