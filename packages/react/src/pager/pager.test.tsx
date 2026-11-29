import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Pager, pageList } from "./pager";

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
});
