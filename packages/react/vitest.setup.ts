import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, expect, vi } from "vitest";

let errors: ReturnType<typeof vi.spyOn>;
let warnings: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  errors = vi.spyOn(console, "error");
  warnings = vi.spyOn(console, "warn");
});

afterEach(() => {
  cleanup();
  // biome-ignore lint/suspicious/noDocumentCookie: resets the shortcuts cookie between tests
  document.cookie = "af-shortcuts=; max-age=0; path=/";
  expect(errors.mock.calls.map((call: unknown[]) => String(call[0]))).toEqual([]);
  expect(warnings.mock.calls.map((call: unknown[]) => String(call[0]))).toEqual([]);
});
