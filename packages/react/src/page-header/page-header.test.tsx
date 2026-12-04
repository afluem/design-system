import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageHeader } from "./page-header.tsx";

describe("PageHeader", () => {
  it("makes the title the h1 and reads the count with it", () => {
    render(<PageHeader title="Suppressions" count="1,204" crumbs="Infrastructure" />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Suppressions 1,204");
    expect(screen.getByText("Infrastructure").className).toBe("af-eyebrow af-crumbs");
  });

  it("renders no empty wrappers without crumbs, description or actions", () => {
    const { container } = render(<PageHeader title="Home" />);
    expect(container.querySelector(".af-crumbs")).toBeNull();
    expect(container.querySelector(".af-page-header-actions")).toBeNull();
    expect(container.querySelector("p")).toBeNull();
  });

  it("sets an address title in mono", () => {
    render(<PageHeader title="ops@example.net" mono />);
    expect(screen.getByRole("heading", { level: 1 }).className).toBe("af-mono");
  });

  it("links back to its list in place of the eyebrow and shows the record's state", () => {
    render(
      <PageHeader
        title="example.com"
        mono
        crumbs="Infrastructure"
        back={{ label: "Domains", href: "/infrastructure/domains" }}
        status={<span>Failing</span>}
      />,
    );
    expect(screen.getByRole("link", { name: "Domains" }).getAttribute("href")).toBe(
      "/infrastructure/domains",
    );
    expect(screen.queryByText("Infrastructure")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("example.comFailing");
  });
});
