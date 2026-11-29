import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LinkProvider } from "../link/link.tsx";
import { Pager, pageList } from "./pager.tsx";

describe("Pager", () => {
  it("keeps the first, the last and the neighbours", () => {
    expect(pageList(1, 260)).toEqual([1, 2, 3, "gap", 260]);
    expect(pageList(50, 260)).toEqual([1, "gap", 49, 50, 51, "gap", 260]);
    expect(pageList(2, 3)).toEqual([1, 2, 3]);
  });

  it("links each page through getHref and marks the current one", () => {
    render(<Pager page={2} pageCount={5} getHref={(p) => `?page=${p}`} />);
    const current = screen.getByRole("link", { name: "Page 2" });
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Next" }).getAttribute("href")).toBe("?page=3");
  });

  it("disables Previous on the first page", () => {
    render(<Pager page={1} pageCount={5} onPageChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Previous" }).hasAttribute("disabled")).toBe(true);
  });

  it("shows a page past the end as the last page", () => {
    render(<Pager page={9} pageCount={5} getHref={(p) => `?page=${p}`} />);
    expect(screen.getByRole("link", { name: "Page 5" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Previous" }).getAttribute("href")).toBe("?page=4");
    expect(screen.getByRole("button", { name: "Next" }).hasAttribute("disabled")).toBe(true);
  });

  it("keeps the keys hint out of the accessibility tree", () => {
    const { container } = render(<Pager page={1} pageCount={3} onPageChange={() => {}} keysHint />);
    const hint = container.querySelector(".af-pager-keys");
    expect(hint?.getAttribute("aria-hidden")).toBe("true");
    expect(hint?.textContent).toBe("JKmoveEnteropen");
  });

  it("uses buttons when there is no URL", async () => {
    const onPageChange = vi.fn();
    render(<Pager page={1} pageCount={5} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Page 2" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("renders its links through the LinkProvider", () => {
    render(
      <LinkProvider render={(props) => <a {...props} data-router="" />}>
        <Pager page={2} pageCount={5} getHref={(p) => `?page=${p}`} />
      </LinkProvider>,
    );
    expect(screen.getByRole("link", { name: "Page 3" }).hasAttribute("data-router")).toBe(true);
    expect(screen.getByRole("link", { name: "Next" }).hasAttribute("data-router")).toBe(true);
  });
});
