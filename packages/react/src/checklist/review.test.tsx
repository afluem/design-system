import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Device, EmailPreview } from "../email-preview/email-preview.tsx";
import { AuthorShare, ChangeNote, EmailMeta } from "../template-editor/template-editor.tsx";
import { type CheckGroup, Checklist, countChecks } from "./checklist.tsx";

const GROUPS: CheckGroup[] = [
  {
    id: "content",
    title: "Content",
    checks: [
      { id: "subject", status: "ok", title: "Subject fits the inbox", value: "29" },
      {
        id: "fallback",
        status: "warn",
        title: "{first_name} is empty for 41 contacts",
        detail: 'Set a fallback such as "there".',
        value: "41",
        action: <button type="button">Set fallback</button>,
      },
    ],
  },
  {
    id: "links",
    title: "Links",
    checks: [{ id: "resolve", status: "ok", title: "3 links resolve" }],
  },
];

describe("Checklist", () => {
  it("counts what passed, warned and failed across the groups", () => {
    expect(countChecks(GROUPS)).toEqual({ ok: 2, warn: 1, fail: 0 });
    render(<Checklist label="Validation" groups={GROUPS} meta="Version 3, 14:31" />);
    const list = screen.getByRole("region", { name: "Validation" });
    expect(list.querySelector(".af-text-heading")?.textContent).toBe(
      "2 passed, 1 warning, 0 failed",
    );
    expect(list.querySelector(".af-text-heading .af-fail")).toBeNull();
  });

  it("says each result in words and gives a problem its weight and its action", () => {
    const { container } = render(<Checklist label="Validation" groups={GROUPS} />);
    const rows = [...container.querySelectorAll(".af-checklist-row")].map((row) => row.textContent);
    expect(rows[0]).toBe("Passed: Subject fits the inbox29");
    expect(rows[1]).toBe(
      'Warning: {first_name} is empty for 41 contactsSet a fallback such as "there".Set fallback41',
    );
    expect(container.querySelectorAll(".af-checklist-row b")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 3, name: "Content 2 checks" })).toBeTruthy();
  });
});

describe("EmailPreview", () => {
  it("frames the email at a real width, in the email's own colors, with its caption", () => {
    render(
      <EmailPreview>
        <Device label="Mobile, dark mode" width={320} phone surface="#161616" ink="#ececec">
          <p>Welcome, Lena.</p>
        </Device>
      </EmailPreview>,
    );
    const figure = screen.getByRole("figure", { name: "Mobile, dark mode" });
    const frame = figure.querySelector(".af-device-frame") as HTMLElement;
    expect(frame.className).toBe("af-device-frame af-device-frame--phone");
    expect(frame.style.width).toBe("320px");
    expect(frame.style.background).toBe("rgb(22, 22, 22)");
  });
});

describe("template editor", () => {
  it("reads a change as who, what it was and what it is now", () => {
    render(
      <ChangeNote
        by="Ana Souza"
        summary="edited the agent's draft, 14:21"
        before="Get started"
        after="Send your first campaign"
      />,
    );
    expect(screen.getByRole("note").textContent).toBe(
      "ASAna Souza edited the agent's draft, 14:21Was: Get startedNow: Send your first campaign",
    );
  });

  it("splits the bar by blocks and names each share", () => {
    const { container } = render(
      <AuthorShare
        parts={[
          { by: "agent", blocks: 5 },
          { by: "Ana Souza", blocks: 2 },
        ]}
      />,
    );
    const widths = [...container.querySelectorAll(".af-share-bar span")].map(
      (part) => (part as HTMLElement).style.width,
    );
    expect(widths).toEqual(["71%", "29%"]);
    expect(screen.getByText(/Agent, 5 blocks/)).toBeTruthy();
    expect(screen.getByText(/Ana Souza, 2 blocks/)).toBeTruthy();
  });

  it("shows what the inbox shows before the email opens", () => {
    render(<EmailMeta subject="Welcome to Acme" from="Acme <hello@mail.example.com>" />);
    expect(screen.getByText("Subject").parentElement?.textContent).toBe("Subject Welcome to Acme");
    expect(screen.queryByText("Preview")).toBeNull();
  });
});
