import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
  // biome-ignore lint/suspicious/noDocumentCookie: resets the shortcuts cookie between tests
  document.cookie = "af-shortcuts=; max-age=0; path=/";
});
