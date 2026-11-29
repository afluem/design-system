import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ShortcutsProvider } from "../shortcuts/shortcuts";
import { ListSearch } from "./list-search";

const field = () => screen.getByRole("searchbox", { name: "Search messages" });

describe("ListSearch", () => {
  it("searches 250ms after the last key", () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    render(<ListSearch value="" onSearch={onSearch} label="Search messages" />);
    fireEvent.change(field(), { target: { value: "len" } });
    act(() => {
      vi.advanceTimersByTime(200);
    });
    fireEvent.change(field(), { target: { value: "lena" } });
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(onSearch).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(60);
    });
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith("lena");
    vi.useRealTimers();
  });

  it("searches at once on Enter and clears on Escape", () => {
    const onSearch = vi.fn();
    render(<ListSearch value="" onSearch={onSearch} label="Search messages" />);
    fireEvent.change(field(), { target: { value: "ops" } });
    fireEvent.keyDown(field(), { key: "Enter" });
    expect(onSearch).toHaveBeenLastCalledWith("ops");
    fireEvent.keyDown(field(), { key: "Escape" });
    expect(onSearch).toHaveBeenLastCalledWith("");
    expect((field() as HTMLInputElement).value).toBe("");
  });

  it("takes the focus with /", () => {
    render(
      <ShortcutsProvider defaultEnabled>
        <ListSearch value="" onSearch={() => {}} label="Search messages" />
      </ShortcutsProvider>,
    );
    fireEvent.keyDown(document.body, { key: "/" });
    expect(document.activeElement).toBe(field());
  });

  it("works without a ShortcutsProvider", () => {
    render(<ListSearch value="lena" onSearch={() => {}} label="Search messages" />);
    expect((field() as HTMLInputElement).value).toBe("lena");
  });
});
