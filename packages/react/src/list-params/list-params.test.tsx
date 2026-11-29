import { describe, expect, it } from "vitest";
import { listSearch, parseListParams, sortDirection, toggleSort } from "./list-params.ts";

const options = { defaultSort: "-time", filterKeys: ["status", "source"] };

describe("list params", () => {
  it("reads search, repeatable filters, sort and page", () => {
    expect(
      parseListParams("?q=lena&status=deferred&status=returned&sort=recipient&page=3", options),
    ).toEqual({
      q: "lena",
      page: 3,
      sort: "recipient",
      filters: { status: ["deferred", "returned"] },
    });
  });

  it("falls back to the defaults for a missing or broken value", () => {
    expect(parseListParams("?page=abc", options)).toEqual({
      q: "",
      page: 1,
      sort: "-time",
      filters: {},
    });
  });

  it("keeps defaults out of the URL", () => {
    const current = parseListParams("", options);
    expect(listSearch(current, {}, options)).toBe("?");
    expect(listSearch(current, { sort: "-time" }, options)).toBe("?");
  });

  it("goes back to page 1 when the search, a filter or the sort changes", () => {
    const current = parseListParams("?status=deferred&page=4", options);
    expect(listSearch(current, { q: "ops" }, options)).toBe("?q=ops&status=deferred");
    expect(listSearch(current, { filters: {} }, options)).toBe("?");
    expect(listSearch(current, { sort: "recipient" }, options)).toBe(
      "?status=deferred&sort=recipient",
    );
    expect(listSearch(current, { page: 5 }, options)).toBe("?status=deferred&page=5");
  });

  it("toggles a column between its two directions", () => {
    expect(toggleSort("-time", "recipient")).toBe("recipient");
    expect(toggleSort("recipient", "recipient")).toBe("-recipient");
    expect(toggleSort("-recipient", "recipient")).toBe("recipient");
    expect(toggleSort(null, "time", "descending")).toBe("-time");
    expect(sortDirection("-time", "time")).toBe("descending");
    expect(sortDirection("-time", "recipient")).toBeUndefined();
  });
});
