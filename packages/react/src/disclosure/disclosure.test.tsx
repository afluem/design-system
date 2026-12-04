import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DisclosureList } from "./index.ts";

describe("DisclosureList", () => {
  it("opens the items that need action at first and the rest on a click", () => {
    render(
      <DisclosureList
        items={[
          {
            id: "spf",
            title: "SPF",
            detail: "Lists the servers",
            end: "Verified",
            children: "v=spf1",
          },
          {
            id: "rp",
            title: "Return-Path",
            end: "Mismatch",
            defaultOpen: true,
            children: "bounce",
          },
        ]}
      />,
    );
    const [spf, rp] = [...document.querySelectorAll("details")];
    expect(rp?.open).toBe(true);
    expect(spf?.open).toBe(false);
    fireEvent.click(screen.getByText("SPF"));
    expect(spf?.open).toBe(true);
    expect(spf?.querySelector("summary")?.textContent).toBe("SPFLists the serversVerified");
  });
});
