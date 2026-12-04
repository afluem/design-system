import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ShortcutsProvider } from "../shortcuts/shortcuts.tsx";
import { type Column, DataTable } from "./data-table.tsx";

type Message = { id: string; to: string; reply: string; time: string };

const ROWS: Message[] = [
  { id: "m1", to: "lena@example.org", reply: "250 2.0.0", time: "14:31:07" },
  { id: "m2", to: "ops@example.net", reply: "421 4.7.0", time: "14:30:52" },
];

const COLUMNS: Column<Message>[] = [
  { id: "to", header: "Recipient", sortable: true, mono: true, cell: (row) => row.to },
  { id: "reply", header: "Reply", width: 110, mono: true, cell: (row) => row.reply },
  {
    id: "time",
    header: "Time",
    width: 100,
    align: "end",
    sortable: true,
    firstSort: "descending",
    cell: (row) => row.time,
  },
];

const base = { label: "Messages", columns: COLUMNS, rowKey: (row: Message) => row.id };

function Harness() {
  const [selected, setSelected] = useState<Set<string>>(new Set(["m1"]));
  return (
    <DataTable
      {...base}
      rows={ROWS}
      selection={{ selected, onChange: setSelected, label: (row) => `Select ${row.to}` }}
    />
  );
}

function Expanding() {
  const [open, setOpen] = useState<Set<string>>(new Set());
  return (
    <DataTable
      {...base}
      rows={ROWS}
      expansion={{
        open,
        onOpenChange: setOpen,
        label: (row) => `Replies to ${row.to}`,
        rows: (row) => [
          { key: `${row.id}-a`, cells: { to: "first try", time: "14:29:00" } },
          { key: `${row.id}-b`, cells: { to: "second try", time: "14:30:00" } },
        ],
        note: (row) => (row.id === "m2" ? "Retry after 15 minutes." : null),
      }}
    />
  );
}

describe("DataTable", () => {
  it("makes each row one real link in the first column", () => {
    render(<DataTable {...base} rows={ROWS} rowHref={(row) => `/messages/${row.id}`} />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/messages/m1",
      "/messages/m2",
    ]);
    expect(links[0]?.className).toBe("af-rowlink");
  });

  it("marks the sorted column and links the next sort", () => {
    render(
      <DataTable {...base} rows={ROWS} sort="-time" getSortHref={(sort) => `?sort=${sort}`} />,
    );
    const time = screen.getByRole("columnheader", { name: /Time/ });
    expect(time.getAttribute("aria-sort")).toBe("descending");
    expect(within(time).getByRole("link").getAttribute("href")).toBe("?sort=time");
    const recipient = screen.getByRole("columnheader", { name: /Recipient/ });
    expect(recipient.getAttribute("aria-sort")).toBe("none");
    expect(within(recipient).getByRole("link").getAttribute("href")).toBe("?sort=to");
    expect(screen.getByRole("columnheader", { name: "Reply" }).hasAttribute("aria-sort")).toBe(
      false,
    );
  });

  it("sorts through a button when there is no URL", async () => {
    const onSortChange = vi.fn();
    render(<DataTable {...base} rows={ROWS} sort={null} onSortChange={onSortChange} />);
    await userEvent.click(screen.getByRole("button", { name: /Time/ }));
    expect(onSortChange).toHaveBeenCalledWith("-time");
  });

  it("selects all rows, and shows a partial selection as indeterminate", async () => {
    render(<Harness />);
    const all = screen.getByRole("checkbox", { name: "Select all rows" }) as HTMLInputElement;
    expect(all.indeterminate).toBe(true);
    await userEvent.click(all);
    expect(
      (screen.getByRole("checkbox", { name: "Select ops@example.net" }) as HTMLInputElement)
        .checked,
    ).toBe(true);
    expect(all.checked).toBe(true);
    await userEvent.click(all);
    expect(
      (screen.getByRole("checkbox", { name: "Select lena@example.org" }) as HTMLInputElement)
        .checked,
    ).toBe(false);
  });

  it("keeps rows on screen and marks the table busy while pending", () => {
    const { container } = render(<DataTable {...base} rows={ROWS} pending />);
    const box = container.querySelector(".af-table-box");
    expect(box?.getAttribute("aria-busy")).toBe("true");
    expect(box?.classList.contains("af-pending")).toBe(true);
    expect(screen.getAllByRole("row")).toHaveLength(3);
  });

  it("shows the empty state under the header", () => {
    render(<DataTable {...base} rows={[]} empty={<p>No message matches "lena@exmaple.org".</p>} />);
    expect(screen.getByRole("columnheader", { name: /Recipient/ })).toBeTruthy();
    expect(screen.getByText(/No message matches/)).toBeTruthy();
  });

  it("moves with J and K from wherever the focus is in a row", () => {
    render(
      <ShortcutsProvider defaultEnabled>
        <DataTable
          {...base}
          rows={ROWS}
          rowHref={(row) => `/messages/${row.id}`}
          selection={{
            selected: new Set(),
            onChange: () => {},
            label: (row) => `Select ${row.to}`,
          }}
          rowNavigation
        />
      </ShortcutsProvider>,
    );
    const links = screen.getAllByRole("link");
    fireEvent.keyDown(document.body, { key: "j" });
    expect(document.activeElement).toBe(links[0]);
    const box = screen.getByRole("checkbox", { name: "Select lena@example.org" });
    box.focus();
    fireEvent.keyDown(box, { key: "j" });
    expect(document.activeElement).toBe(links[1]);
  });

  it("keeps a cell's second line out of the row link's name", () => {
    const columns = COLUMNS.map((column, index) =>
      index === 0 ? { ...column, detail: () => "Welcome series. Email 1, version 3" } : column,
    );
    render(<DataTable {...base} columns={columns} rows={ROWS} rowHref={(row) => `/m/${row.id}`} />);
    const link = screen.getAllByRole("link")[0];
    expect(link?.textContent).not.toContain("Welcome series");
    expect(link?.closest("td")?.textContent).toContain("Welcome series. Email 1, version 3");
  });

  it("lets the keyboard scroll a table that has nothing to focus", () => {
    const plain = { ...base, columns: COLUMNS.map((column) => ({ ...column, sortable: false })) };
    const { rerender } = render(<DataTable {...plain} rows={ROWS} />);
    const region = screen.getByRole("region", { name: "Messages" });
    expect(region.getAttribute("tabindex")).toBe("0");
    rerender(<DataTable {...plain} rows={ROWS} rowHref={(row) => `/messages/${row.id}`} />);
    expect(screen.queryByRole("region", { name: "Messages" })).toBeNull();
  });

  it("adds a row of totals under the rows, in each column's alignment", () => {
    const { container, rerender } = render(
      <DataTable {...base} rows={ROWS} totals={{ to: "Total", time: "2" }} />,
    );
    const cells = [...container.querySelectorAll("tfoot td")];
    expect(cells.map((cell) => cell.textContent)).toEqual(["Total", "", "2"]);
    expect(cells[2]?.className).toBe("af-num");
    rerender(<DataTable {...base} rows={[]} totals={{ to: "Total" }} />);
    expect(container.querySelector("tfoot")).toBeNull();
  });

  it("opens a row to show the rows under it in the same columns, and a note", async () => {
    const user = userEvent.setup();
    const { container } = render(<Expanding />);
    expect(container.querySelectorAll(".af-table-sub")).toHaveLength(0);
    const toggle = screen.getByRole("button", { name: "Show replies to ops@example.net" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    await user.click(toggle);
    const hide = screen.getByRole("button", { name: "Hide replies to ops@example.net" });
    expect(hide.getAttribute("aria-expanded")).toBe("true");
    const subs = [...container.querySelectorAll<HTMLTableRowElement>("tr.af-table-sub")];
    expect(subs).toHaveLength(3);
    expect(hide.getAttribute("aria-controls")).toBe(subs[0]?.id);
    expect([...(subs[0]?.cells ?? [])].map((cell) => cell.textContent)).toEqual([
      "",
      "first try",
      "",
      "14:29:00",
    ]);
    expect(subs[0]?.cells[3]?.className).toBe("af-num");
    expect(subs[2]?.textContent).toBe("Retry after 15 minutes.");
    expect(hide.closest("tr")?.getAttribute("data-open")).toBe("true");
    await user.click(hide);
    expect(container.querySelectorAll(".af-table-sub")).toHaveLength(0);
  });
});
