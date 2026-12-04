import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LinkProvider } from "../link/index.ts";
import { LinkList } from "./index.ts";

describe("LinkList", () => {
  it("makes each row one link through the app's router, with its line and end", () => {
    render(
      <LinkProvider render={(props) => <a data-router="" {...props} />}>
        <LinkList
          label="Domains"
          rows={[
            { id: "a", href: "/domains/a", title: "example.com", mono: true, end: "Failing" },
            { id: "b", href: "/domains/b", title: "example.net", detail: "Checked 14:02 UTC" },
          ]}
          footer="2 of 2"
        />
      </LinkProvider>,
    );
    const list = screen.getByRole("list", { name: "Domains" });
    const links = screen.getAllByRole("link");
    expect(links.map((l) => [l.getAttribute("href"), l.hasAttribute("data-router")])).toEqual([
      ["/domains/a", true],
      ["/domains/b", true],
    ]);
    expect(links[0]?.textContent).toBe("example.comFailing");
    expect(links[0]?.querySelector(".af-mono")).toBeTruthy();
    expect(links[1]?.textContent).toContain("Checked 14:02 UTC");
    expect(list.querySelector(".af-link-list-foot")?.textContent).toBe("2 of 2");
  });
});
