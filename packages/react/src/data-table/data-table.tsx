"use client";

import type * as React from "react";
import { Fragment, useEffect, useId, useRef } from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";
import { useLink } from "../link/link.tsx";
import { sortDirection, toggleSort } from "../list-params/list-params.ts";
import { useRowNavigation } from "../row-navigation/row-navigation.ts";

export interface Column<Row> {
  id: string;
  header: React.ReactNode;
  /** Fixed width in px; one column without a width takes the rest. */
  width?: number;
  /** "end" for numbers and dates. */
  align?: "start" | "end";
  /** Values in IBM Plex Mono: addresses, ids, codes, counts. */
  mono?: boolean;
  sortable?: boolean;
  /** The first press sorts this way; dates and counts usually start descending. */
  firstSort?: "ascending" | "descending";
  cell: (row: Row) => React.ReactNode;
  /** A second, quieter line under the value. It stays out of the row link's name. */
  detail?: (row: Row) => React.ReactNode;
}

export interface DataTableSelection<Row> {
  selected: ReadonlySet<string>;
  onChange: (next: Set<string>) => void;
  /** Names the row for its checkbox: "Select ops@example.net". */
  label: (row: Row) => string;
}

export interface DataTableSubRow {
  key: string;
  /** The cells of the row under its parent, keyed by column id, in that column's alignment. */
  cells: Partial<Record<string, React.ReactNode>>;
}

export interface DataTableExpansion<Row> {
  /** The keys of the rows open now. */
  open: ReadonlySet<string>;
  onOpenChange: (next: Set<string>) => void;
  /** Names what opens, for the toggle: "Addresses of SendGrid". */
  label: (row: Row) => string;
  /** The rows under an open row, in the table's columns: one address of a source. */
  rows?: (row: Row) => DataTableSubRow[];
  /** One block under them across the columns: what to fix, an action. */
  note?: (row: Row) => React.ReactNode;
}

export interface DataTableProps<Row> {
  /** Names the table for assistive technology. */
  label: string;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  /** Makes each row one link; the link sits in `linkColumn`, the first column by default. */
  rowHref?: (row: Row) => string;
  linkColumn?: string;
  sort?: string | null;
  /** Sort headers as links, so the sort lives in the URL. */
  getSortHref?: (sort: string) => string;
  /** Sort headers as buttons, when there is no URL. */
  onSortChange?: (sort: string) => void;
  selection?: DataTableSelection<Row>;
  /** Rows that open to show the rows under them, with a toggle in a first column. */
  expansion?: DataTableExpansion<Row>;
  /** Rows on screen stay at 60% with aria-busy while new rows load. */
  pending?: boolean;
  /** Shown in place of the rows when there are none; the header stays. */
  empty?: React.ReactNode;
  /** A last row of totals under the rows, keyed by column id: `{ provider: "Total", sent: "524,561" }`. */
  totals?: Partial<Record<string, React.ReactNode>>;
  /** The `af-table-foot` row: a `LoadMore`, or a count alone. */
  footer?: React.ReactNode;
  /** J and K move through the rows. Turn it on for the page's main list only. */
  rowNavigation?: boolean;
  /** Drops the table's own box, for a table inside a `Card`. */
  bare?: boolean;
  /**
   * "auto" lets the browser size the columns to their content, for a preview of data whose
   * shape is not known. Lists stay "fixed", so nothing moves while rows load.
   */
  layout?: "fixed" | "auto";
  className?: string;
}

function RowNavigation({ container }: { container: React.RefObject<HTMLElement | null> }) {
  useRowNavigation(container);
  return null;
}

function SelectAll<Row>({
  rows,
  rowKey,
  selection,
}: {
  rows: Row[];
  rowKey: (row: Row) => string;
  selection: DataTableSelection<Row>;
}) {
  const input = useRef<HTMLInputElement>(null);
  const keys = rows.map(rowKey);
  const count = keys.filter((key) => selection.selected.has(key)).length;
  const all = keys.length > 0 && count === keys.length;
  useEffect(() => {
    if (input.current) input.current.indeterminate = count > 0 && !all;
  }, [count, all]);
  return (
    <label className="af-check af-check--cell">
      <input
        ref={input}
        type="checkbox"
        aria-label="Select all rows"
        checked={all}
        onChange={() => {
          const next = new Set(selection.selected);
          for (const key of keys) {
            if (all) next.delete(key);
            else next.add(key);
          }
          selection.onChange(next);
        }}
      />
      <span />
    </label>
  );
}

const FLEXIBLE_COLUMN = 120;

export function DataTable<Row>({
  label,
  columns,
  rows,
  rowKey,
  rowHref,
  linkColumn,
  sort = null,
  getSortHref,
  onSortChange,
  selection,
  expansion,
  pending = false,
  empty,
  footer,
  totals,
  rowNavigation = false,
  bare = false,
  layout = "fixed",
  className,
}: DataTableProps<Row>) {
  const link = useLink();
  const minWidth =
    columns.reduce((sum, column) => sum + (column.width ?? FLEXIBLE_COLUMN), 0) +
    (selection ? 44 : 0) +
    (expansion ? 44 : 0);
  const focusable = Boolean(rowHref || selection || columns.some((column) => column.sortable));
  const box = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const linkId = linkColumn ?? columns[0]?.id;
  const span = columns.length + (selection ? 1 : 0) + (expansion ? 1 : 0);
  const lead = (selection ? 1 : 0) + (expansion ? 1 : 0);
  const cellClass = (column: Column<Row>) =>
    cx(column.align === "end" && "af-num", column.mono && "af-mono");

  const header = (column: Column<Row>) => {
    if (!column.sortable) return column.header;
    const direction = sortDirection(sort, column.id);
    const next = toggleSort(sort, column.id, column.firstSort);
    const arrow = (
      <span className="af-sort-icon">
        <Icon name={direction === "ascending" ? "arrowUp" : "arrowDown"} size={12} />
      </span>
    );
    return getSortHref ? (
      link({
        className: "af-sort",
        href: getSortHref(next),
        children: (
          <>
            {column.header}
            {arrow}
          </>
        ),
      })
    ) : (
      <button type="button" className="af-sort" onClick={() => onSortChange?.(next)}>
        {column.header}
        {arrow}
      </button>
    );
  };

  return (
    <div
      ref={box}
      className={cx(!bare && "af-table-box", pending && "af-pending", className)}
      aria-busy={pending || undefined}
    >
      {rowNavigation ? <RowNavigation container={box} /> : null}
      <div
        className="af-table-scroll"
        {...(focusable ? {} : { tabIndex: 0, role: "region", "aria-label": label })}
      >
        <table
          className={cx("af-table", layout === "fixed" && "af-table--fixed")}
          aria-label={label}
          style={
            layout === "fixed"
              ? ({ "--af-table-min": `${minWidth}px` } as React.CSSProperties)
              : undefined
          }
        >
          <colgroup>
            {selection ? <col className="af-col-select" /> : null}
            {expansion ? <col className="af-col-select" /> : null}
            {columns.map((column) => (
              <col key={column.id} style={column.width ? { width: column.width } : undefined} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {selection ? (
                <th>
                  <SelectAll rows={rows} rowKey={rowKey} selection={selection} />
                </th>
              ) : null}
              {expansion ? (
                <th>
                  <span className="af-sr">Open</span>
                </th>
              ) : null}
              {columns.map((column) => (
                <th
                  key={column.id}
                  className={column.align === "end" ? "af-num" : undefined}
                  aria-sort={
                    column.sortable ? (sortDirection(sort, column.id) ?? "none") : undefined
                  }
                >
                  {header(column)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && empty ? (
              <tr>
                <td colSpan={span} className="af-table-empty">
                  {empty}
                </td>
              </tr>
            ) : null}
            {rows.map((row) => {
              const key = rowKey(row);
              const selected = selection?.selected.has(key) ?? false;
              const open = expansion?.open.has(key) ?? false;
              const subId = `${id}-${key.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
              const subRows = open ? (expansion?.rows?.(row) ?? []) : [];
              const note = open ? expansion?.note?.(row) : null;
              return (
                <Fragment key={key}>
                  <tr
                    aria-selected={selection ? selected : undefined}
                    data-open={expansion ? open : undefined}
                  >
                    {selection ? (
                      <td>
                        <label className="af-check af-check--cell">
                          <input
                            type="checkbox"
                            aria-label={selection.label(row)}
                            checked={selected}
                            onChange={() => {
                              const next = new Set(selection.selected);
                              if (selected) next.delete(key);
                              else next.add(key);
                              selection.onChange(next);
                            }}
                          />
                          <span />
                        </label>
                      </td>
                    ) : null}
                    {expansion ? (
                      <td className="af-table-toggle">
                        <button
                          type="button"
                          className="af-icon-button"
                          aria-expanded={open}
                          aria-controls={open ? subId : undefined}
                          aria-label={`${open ? "Hide" : "Show"} ${expansion.label(row).toLowerCase()}`}
                          onClick={() => {
                            const next = new Set(expansion.open);
                            if (open) next.delete(key);
                            else next.add(key);
                            expansion.onOpenChange(next);
                          }}
                        >
                          <Icon name={open ? "chevronDown" : "chevronRight"} size={16} />
                        </button>
                      </td>
                    ) : null}
                    {columns.map((column) => {
                      const content = column.cell(row);
                      return (
                        <td key={column.id} className={cellClass(column)}>
                          {rowHref && column.id === linkId
                            ? link({
                                className: "af-rowlink",
                                href: rowHref(row),
                                children: content,
                              })
                            : content}
                          {column.detail ? (
                            <>
                              <br />
                              <span className="af-muted af-text-caption">{column.detail(row)}</span>
                            </>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                  {subRows.map((sub, index) => (
                    <tr key={sub.key} id={index === 0 ? subId : undefined} className="af-table-sub">
                      {lead ? <td colSpan={lead} /> : null}
                      {columns.map((column) => (
                        <td key={column.id} className={cellClass(column)}>
                          {sub.cells[column.id]}
                        </td>
                      ))}
                    </tr>
                  ))}
                  {note ? (
                    <tr
                      className="af-table-sub af-table-sub--note"
                      id={subRows.length ? undefined : subId}
                    >
                      {lead ? <td colSpan={lead} /> : null}
                      <td colSpan={columns.length}>
                        <div className="af-table-note">{note}</div>
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              );
            })}
          </tbody>
          {totals && rows.length > 0 ? (
            <tfoot>
              <tr>
                {lead ? <td colSpan={lead} /> : null}
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cx(column.align === "end" && "af-num", column.mono && "af-mono")}
                  >
                    {totals[column.id]}
                  </td>
                ))}
              </tr>
            </tfoot>
          ) : null}
        </table>
      </div>
      {footer ? <div className="af-table-foot">{footer}</div> : null}
    </div>
  );
}
