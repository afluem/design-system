import { afterEach, beforeEach, expect, vi } from "vitest";

let errors: ReturnType<typeof vi.spyOn>;
let warnings: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  errors = vi.spyOn(console, "error");
  warnings = vi.spyOn(console, "warn");
});

afterEach(() => {
  expect(errors.mock.calls.map((call: unknown[]) => String(call[0]))).toEqual([]);
  expect(warnings.mock.calls.map((call: unknown[]) => String(call[0]))).toEqual([]);
});
