import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { curlOf, RequestSheet } from "./index.ts";

describe("RequestSheet", () => {
  it("writes each request as a curl that keeps the key in a variable", () => {
    expect(
      curlOf({ method: "GET", path: "/v1/messages?status=deferred" }, "https://mail.example.com"),
    ).toBe(
      'curl https://mail.example.com/v1/messages?status=deferred \\\n  -H "Authorization: Bearer $AFLUEM_API_KEY"',
    );
    expect(
      curlOf({ method: "POST", path: "/v1/queues/gmail/retry" }, "https://m.example.com", "KEY"),
    ).toContain("curl -X POST https://m.example.com/v1/queues/gmail/retry");
  });

  it("names every request of the view in its own block", () => {
    render(
      <RequestSheet
        open
        onOpenChange={() => {}}
        origin="https://mail.example.com"
        requests={[
          { method: "GET", path: "/v1/webhooks/wh_02" },
          { method: "POST", path: "/v1/webhooks/wh_02/enable" },
        ]}
      />,
    );
    expect(screen.getByRole("figure", { name: "GET /v1/webhooks/wh_02" })).toBeTruthy();
    expect(screen.getByRole("figure", { name: "POST /v1/webhooks/wh_02/enable" })).toBeTruthy();
  });
});
