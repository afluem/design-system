export interface ListParams {
  /** The search text; "" when none. */
  q: string;
  /** How many pages of the list are on screen, from 1, so a reload shows the same rows. */
  page: number;
  /** A column id, "-" first for descending ("-time"); null when the list has no sort. */
  sort: string | null;
  /** Repeatable filters, such as `status=deferred&status=returned`. */
  filters: Record<string, string[]>;
}

export interface ListParamsOptions {
  /** The sort the list uses when the URL names none; left out of the URL. */
  defaultSort?: string;
  /** The filter keys this list reads, in the order they are written. */
  filterKeys?: string[];
}

export type ListChanges = Partial<Omit<ListParams, "filters">> & {
  filters?: Record<string, string[]>;
};

/** Reads a list's state from a query string or URLSearchParams. */
export function parseListParams(
  search: string | URLSearchParams,
  { defaultSort, filterKeys = [] }: ListParamsOptions = {},
): ListParams {
  const params = typeof search === "string" ? new URLSearchParams(search) : search;
  const page = Number.parseInt(params.get("page") ?? "", 10);
  const filters: Record<string, string[]> = {};
  for (const key of filterKeys) {
    const values = params.getAll(key).filter(Boolean);
    if (values.length > 0) filters[key] = values;
  }
  return {
    q: (params.get("q") ?? "").trim(),
    page: Number.isFinite(page) && page > 0 ? page : 1,
    sort: params.get("sort") ?? defaultSort ?? null,
    filters,
  };
}

/**
 * Writes the query string for a change ("?q=lena&status=deferred&sort=-time&page=2").
 * Defaults stay out of the URL, and a new search, filter or sort goes back to page 1.
 */
export function listSearch(
  current: ListParams,
  changes: ListChanges,
  { defaultSort, filterKeys }: ListParamsOptions = {},
): string {
  const next: ListParams = {
    q: changes.q ?? current.q,
    sort: changes.sort !== undefined ? changes.sort : current.sort,
    filters: changes.filters ?? current.filters,
    page: changes.page ?? current.page,
  };
  const reset =
    (changes.q !== undefined && changes.q !== current.q) ||
    (changes.sort !== undefined && changes.sort !== current.sort) ||
    changes.filters !== undefined;
  if (reset && changes.page === undefined) next.page = 1;

  const out = new URLSearchParams();
  if (next.q) out.set("q", next.q);
  const keys = filterKeys ?? Object.keys(next.filters);
  for (const key of keys) for (const value of next.filters[key] ?? []) out.append(key, value);
  if (next.sort && next.sort !== defaultSort) out.set("sort", next.sort);
  if (next.page > 1) out.set("page", String(next.page));
  const text = out.toString();
  return text ? `?${text}` : "?";
}

/** The next sort when a column header is pressed: its default direction, then the other one. */
export function toggleSort(
  current: string | null,
  column: string,
  firstDirection: "ascending" | "descending" = "ascending",
): string {
  if (current === column) return `-${column}`;
  if (current === `-${column}`) return column;
  return firstDirection === "descending" ? `-${column}` : column;
}

/** The `aria-sort` value of a column for the current sort. */
export function sortDirection(
  current: string | null,
  column: string,
): "ascending" | "descending" | undefined {
  if (current === column) return "ascending";
  if (current === `-${column}`) return "descending";
  return undefined;
}
