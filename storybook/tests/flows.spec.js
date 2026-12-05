import { expect, test } from "@playwright/test";

const open = async (page, id) => {
  await page.goto(`iframe.html?viewMode=story&id=${id}&globals=theme:light;a11y.manual:!true`);
  await page.locator("body.sb-show-main").waitFor();
  await page.locator("#storybook-root > *").first().waitFor({ state: "attached" });
};

test.describe("flows", () => {
  test("send test: C opens the form, Enter sends, the result shows the receipt", async ({
    page,
  }) => {
    await open(page, "screens-infrastructure--overview");
    await page.keyboard.press("c");
    const form = page.getByRole("dialog", { name: "Send test" });
    await expect(form).toBeVisible();
    await expect(page.getByRole("textbox", { name: "To" })).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Send test" }).last()).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await expect(form.getByRole("status")).toHaveText("Sending to ops@example.org");
    await expect(form.getByRole("textbox", { name: "To" })).toBeHidden();
    const result = page.getByRole("dialog", { name: "Test to ops@example.org" });
    await expect(result).toBeVisible();
    await expect(
      result.getByRole("figure", { name: "Session receipt for mx.example.org:25" }),
    ).toBeVisible();
    await expect(result.getByRole("button", { name: "Done" })).toBeFocused();

    await result.getByRole("button", { name: "Send another" }).click();
    await expect(page.getByRole("textbox", { name: "To" })).toHaveValue("ops@example.org");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("overview: the pointer over an hour of the volume chart gives each count and the total", async ({
    page,
  }) => {
    await open(page, "screens-infrastructure--overview");
    const chart = page.getByRole("figure", { name: /per hour/i });
    const box = await chart.boundingBox();
    await page.mouse.move(
      (box?.x ?? 0) + (box?.width ?? 0) * 0.6,
      (box?.y ?? 0) + (box?.height ?? 0) * 0.5,
    );
    const tip = chart.getByRole("status");
    await expect(tip).toBeVisible();
    await expect(tip).toContainText("Nov 30,");
    await expect(tip).toContainText("Delivered");
    await expect(tip).toContainText("Total");
    await page.mouse.move(0, 0);
    await expect(tip).toBeHidden();
  });

  test("overview: Refresh dims the page under the loader until the numbers return", async ({
    page,
  }) => {
    await open(page, "screens-infrastructure--overview");
    const loader = page.getByRole("status").filter({ hasText: "Refreshing overview" });
    await expect(loader).toHaveCount(0);
    await page.getByRole("button", { name: "Refresh" }).click();
    await expect(loader).toBeVisible();
    await expect(page.locator(".af-refreshing")).toHaveAttribute("aria-busy", "true");
    await expect(page.getByRole("button", { name: "Refresh" })).toBeFocused();
    await expect(loader).toHaveCount(0);
    await expect(page.locator(".af-refreshing")).not.toHaveAttribute("aria-busy");
  });

  test("message: picking an attempt shows its session receipt", async ({ page }) => {
    await open(page, "screens-infrastructure--message");
    await expect(
      page.getByRole("figure", { name: "Attempt 3 for mx2.example.net:25" }),
    ).toBeVisible();
    await page.getByRole("group", { name: "Attempt" }).getByRole("button", { name: "1" }).click();
    await expect(
      page.getByRole("figure", { name: "Attempt 1 for mx1.example.net:25" }),
    ).toBeVisible();
  });

  test("domain: Check DNS now runs the check and updates its time", async ({ page }) => {
    await open(page, "screens-infrastructure--domain");
    await expect(page.getByText("Checked 14:30 UTC")).toBeVisible();
    const check = page.getByRole("button", { name: "Check DNS now" });
    await check.click();
    await expect(check).toHaveAttribute("aria-busy", "true");
    await expect(page.getByText("Checked 14:32 UTC")).toBeVisible();
    await expect(check).not.toHaveAttribute("aria-busy", "true");
  });

  test("webhook delivery: Redeliver now adds a delivered attempt", async ({ page }) => {
    await open(page, "screens-infrastructure--webhook-delivery");
    const redeliver = page.getByRole("button", { name: "Redeliver now" });
    await redeliver.click();
    await expect(page.getByText("Attempt 3: 200")).toBeVisible();
    await expect(page.getByText("3 of 5")).toBeVisible();
    await expect(redeliver).toBeDisabled();
  });

  test("sidebar: the highlight follows the pointer across links and leaves with it", async ({
    page,
  }) => {
    await open(page, "screens-infrastructure--overview");
    const nav = page.getByRole("navigation", { name: "Infrastructure" });
    const highlight = nav.locator(".af-nav-highlight");
    await expect(highlight).not.toHaveAttribute("data-visible");
    const messages = nav.getByRole("link", { name: "Messages" });
    await messages.hover();
    await expect(highlight).toHaveAttribute("data-visible", "");
    await expect
      .poll(async () => (await highlight.boundingBox())?.y)
      .toBe((await messages.boundingBox())?.y);
    const domains = nav.getByRole("link", { name: "Domains" });
    await domains.hover();
    await expect
      .poll(async () => (await highlight.boundingBox())?.y)
      .toBe((await domains.boundingBox())?.y);
    await page.mouse.move(800, 400);
    await expect(highlight).not.toHaveAttribute("data-visible");
  });

  test("sidebar: [ folds it into a rail of page icons and back, and the search button opens the command menu", async ({
    page,
  }) => {
    await open(page, "screens-infrastructure--overview");
    await page.evaluate(() => window.localStorage.removeItem("af-sidebar-rail"));
    const shell = page.locator(".af-shell--app");
    const nav = page.getByRole("navigation", { name: "Infrastructure" });
    await page.keyboard.press("[");
    await expect(shell).toHaveAttribute("data-rail", "true");
    await expect(nav.getByRole("link", { name: "Messages" })).toBeVisible();
    expect((await page.locator(".af-shell--app > .af-sidebar").boundingBox())?.width).toBe(60);
    await page.getByRole("button", { name: "Unfold the sidebar" }).click();
    await expect(shell).not.toHaveAttribute("data-rail");
    await page.getByRole("button", { name: /Search or jump to/ }).click();
    await expect(page.getByRole("dialog", { name: /Command menu/ })).toBeVisible();
  });

  test("messages screen: Load more adds the next 25 to the count", async ({ page }) => {
    await open(page, "screens-infrastructure--messages");
    const count = page.getByRole("status").filter({ hasText: "of 18,402" });
    await expect(count).toHaveText("25 of 18,402");
    await page.getByRole("button", { name: "Load 25 more" }).click();
    await expect(count).toHaveText("50 of 18,402");
  });

  test("react list: Load more shows the remaining rows and then leaves", async ({ page }) => {
    await open(page, "react-lists--messages-list");
    await expect(page.getByRole("status").filter({ hasText: "of 7" })).toHaveText("4 of 7");
    await expect(page.getByRole("table", { name: "Messages" }).locator("tbody tr")).toHaveCount(4);
    await page.getByRole("button", { name: "Load 3 more" }).click();
    await expect(page.getByRole("table", { name: "Messages" }).locator("tbody tr")).toHaveCount(7);
    await expect(page.getByRole("status").filter({ hasText: "of 7" })).toHaveText("7 of 7");
    await expect(page.getByRole("button", { name: /^Load/ })).toHaveCount(0);
  });

  test("members: C invites a person, who shows in the list as invited", async ({ page }) => {
    await open(page, "screens-settings--members");
    await page.keyboard.press("c");
    const dialog = page.getByRole("dialog", { name: "Invite members" });
    await expect(dialog).toBeVisible();
    const email = dialog.getByRole("textbox", { name: "Email address" });
    await expect(email).toBeFocused();
    await email.fill("lia@acme.example");
    await dialog.getByRole("combobox", { name: "Infrastructure" }).selectOption("Read");
    await dialog.getByRole("button", { name: "Send invite" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByText("Invited lia@acme.example")).toBeVisible();
    const row = page
      .getByRole("table", { name: "Members" })
      .getByRole("row", { name: /lia@acme\.example/ });
    await expect(row).toContainText("Invite sent");
    await expect(row).toContainText("Read");
  });

  test("smtp credentials: the password shows once and Done asks when nothing was copied", async ({
    page,
  }) => {
    await open(page, "screens-settings--smtp-credentials");
    await page.keyboard.press("c");
    const form = page.getByRole("dialog", { name: "Create SMTP credential" });
    await expect(form.getByRole("textbox", { name: "Username" })).toBeFocused();
    await page.keyboard.type("crm-sync");
    await page.keyboard.press("Enter");
    const secret = page.getByRole("dialog", { name: "SMTP credential crm-sync created" });
    await expect(secret).toBeVisible();
    await expect(secret.getByRole("button", { name: "Copy password" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(secret).toBeVisible();
    await secret.getByRole("button", { name: "Done" }).click();
    await expect(
      secret.getByText("Close without copying? You will not see this password again."),
    ).toBeVisible();
    await expect(secret.getByRole("button", { name: "Go back" })).toBeFocused();
    await secret.getByRole("button", { name: "Close anyway" }).click();
    await expect(secret).toHaveCount(0);
    await expect(
      page.getByRole("table", { name: "SMTP credentials" }).getByRole("row", { name: /crm-sync/ }),
    ).toContainText("Never used");
  });

  test("send test result at 800px: the whole receipt fits, with no scroll", async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 800 });
    await open(page, "screens-infrastructure--send-test-result");
    const result = page.getByRole("dialog", { name: "Test to ops@example.org" });
    await expect(result).toBeVisible();
    const overflow = await result.evaluate((dialog) => {
      const body = dialog.querySelector(".af-dialog-body");
      return body ? body.scrollHeight - body.clientHeight : -1;
    });
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(result.getByText("173.6ms").last()).toBeInViewport();
  });

  for (const height of [300, 420]) {
    test(`send test result at ${height}px: the dialog scrolls to the end of the receipt`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1100, height });
      await open(page, "screens-infrastructure--send-test-result");
      const result = page.getByRole("dialog", { name: "Test to ops@example.org" });
      await expect(result).toBeVisible();
      await expect(result.getByRole("button", { name: "Done" })).toBeInViewport();
      const end = await result.evaluate((dialog) => {
        const body = dialog.querySelector(".af-dialog-body");
        const receipt = dialog.querySelector(".af-receipt");
        if (!body || !receipt) return null;
        body.scrollTop = body.scrollHeight;
        return {
          scrolls: body.scrollHeight > body.clientHeight,
          gap: body.getBoundingClientRect().bottom - receipt.getBoundingClientRect().bottom,
          edge: getComputedStyle(dialog, "::after").boxShadow,
        };
      });
      expect(end?.scrolls).toBe(true);
      expect(end?.gap).toBeGreaterThanOrEqual(0);
      expect(end?.edge).toContain("inset");
    });
  }

  for (const [width, height] of [
    [1280, 1000],
    [375, 740],
  ]) {
    test(`shell at ${width}x${height}: a short page fits the window, with no sideways scroll`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await open(page, "screens-settings--members");
      const box = await page.evaluate(() => {
        const content = document.querySelector(".af-content")?.getBoundingClientRect();
        const topbar = document.querySelector(".af-topbar")?.getBoundingClientRect();
        return {
          scroll: document.documentElement.scrollHeight - window.innerHeight,
          sideways: document.documentElement.scrollWidth - window.innerWidth,
          gap: topbar && topbar.height > 0 ? (content?.top ?? 0) - topbar.bottom : null,
        };
      });
      expect(box.scroll).toBeLessThanOrEqual(0);
      expect(box.sideways).toBeLessThanOrEqual(0);
      if (box.gap !== null) expect(box.gap).toBeLessThanOrEqual(8);
    });
  }

  test("metric page: the arrow keys read the chart, the range picker applies a preset and a range of days", async ({
    page,
  }) => {
    await open(page, "screens-infrastructure--delivered");
    await expect(page.locator('a.af-metric[aria-current="page"]')).toContainText("Delivered");
    const chart = page.getByRole("figure", { name: /Delivered rate per hour/ });
    await chart.focus();
    await page.keyboard.press("End");
    const tooltip = chart.getByRole("status");
    await expect(tooltip).toContainText("14:00, partial");
    await page.keyboard.press("ArrowLeft");
    await expect(tooltip).toContainText("13:00");
    await expect(tooltip).toContainText("Sent965");
    await page.keyboard.press("Escape");
    await expect(tooltip).toBeHidden();

    const picker = page.getByRole("button", { name: /^Range: / });
    await expect(picker).toHaveAccessibleName("Range: Last 24 hours");
    await picker.click();
    await page.getByRole("button", { name: "Last 7 days" }).click();
    await expect(picker).toHaveAccessibleName("Range: Last 7 days");
    await picker.click();
    await page.getByRole("button", { name: /November 20, 2026/ }).click();
    await page.getByRole("button", { name: /November 24, 2026/ }).click();
    await expect(picker).toHaveAccessibleName("Range: Nov 20 - Nov 24");
    await picker.click();
    await expect(page.getByRole("button", { name: /November 10, 2026/ })).toBeDisabled();
  });

  test("contacts: Add contact opens on Email, and adding one confirms it", async ({ page }) => {
    await open(page, "screens-messaging--contacts");
    await page.getByRole("button", { name: "Add contact" }).click();
    const dialog = page.getByRole("dialog", { name: "Add contact" });
    const email = dialog.getByRole("textbox", { name: "Email" });
    await expect(email).toBeFocused();
    await email.fill("noa@example.com");
    await dialog.getByRole("checkbox", { name: "Tips" }).check();
    await dialog.getByRole("button", { name: "Add contact" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByText("Added noa@example.com")).toBeVisible();
  });

  test("contact: a left topic stays off, and Save topics waits for a change", async ({ page }) => {
    await open(page, "screens-messaging--contact");
    await expect(page.getByRole("checkbox", { name: /Tips/ })).toBeDisabled();
    const save = page.getByRole("button", { name: "Save topics" });
    await expect(save).toBeDisabled();
    await page.getByRole("checkbox", { name: "Events" }).check();
    await expect(save).toBeEnabled();
    await save.click();
    await expect(page.getByText("Saved the topics of Rafael Costa")).toBeVisible();
  });

  test("contact import: a person changes the mapping and the topics, then confirms", async ({
    page,
  }) => {
    await open(page, "screens-messaging--contact-import");
    const confirm = page.getByRole("button", { name: "Import 245 contacts" });
    await page.getByRole("combobox", { name: "Field for plan" }).selectOption("email");
    await expect(page.getByText("Exactly one column maps to Email.")).toBeVisible();
    await expect(confirm).toBeDisabled();
    await page.getByRole("combobox", { name: "Field for plan" }).selectOption("ignore");
    await expect(confirm).toBeEnabled();
    await page.getByRole("checkbox", { name: "Product updates" }).check();
    await confirm.click();
    await expect(page.getByText("Imported by Ana Souza, 11-30 14:41 UTC")).toBeVisible();
    const skipped = page.getByRole("table", { name: "Skipped rows" });
    await expect(skipped.locator("tbody tr")).toHaveCount(6);
    const panel = page.getByRole("complementary", { name: "Import" });
    await expect(panel).toContainText("Product updates");
    await expect(panel).toContainText("Leave out");
  });
  test("newsletter checks: each person's time zone shows the first and last send", async ({
    page,
  }) => {
    await open(page, "screens-messaging--newsletter-checks");
    const panel = page.getByRole("complementary", { name: "Approval and sending" });
    await expect(panel.getByText("First send")).toHaveCount(0);
    await panel.getByRole("checkbox", { name: "In each person's time zone" }).check();
    await expect(panel.getByRole("textbox", { name: "Date and time, local" })).toBeVisible();
    await expect(panel.getByText("12-01 22:00 UTC")).toBeVisible();
    await expect(panel.getByText("12-02 17:00 UTC")).toBeVisible();
    await panel.getByRole("button", { name: "Send now" }).click();
    await expect(panel.getByText("First send")).toHaveCount(0);
  });

  test("newsletter recipients: the Outcome chip filters and is removed", async ({ page }) => {
    await open(page, "screens-messaging--newsletter-recipients");
    const table = page.getByRole("table", { name: "Recipients" });
    await expect(table.locator("tbody tr")).toHaveCount(7);
    await page.getByRole("button", { name: "Outcome" }).click();
    await page.getByRole("menuitem", { name: /Opened/ }).click();
    await expect(table.locator("tbody tr")).toHaveCount(4);
    await expect(page.getByText("25 of 5,981")).toBeVisible();
    await page.getByRole("button", { name: /Remove/ }).click();
    await expect(table.locator("tbody tr")).toHaveCount(7);
  });

  test("journey: selecting a node shows its settings, and selecting it again the journey's", async ({
    page,
  }) => {
    await open(page, "screens-messaging--journey");
    const canvas = page.getByRole("region", { name: "Trial onboarding" });
    const wait = canvas.getByRole("button", { name: "2 days" });
    await expect(wait).toHaveAttribute("aria-pressed", "true");
    const panel = page.getByRole("complementary", { name: "Step" });
    await expect(panel.getByRole("textbox", { name: "Wait" })).toHaveValue("48");
    await canvas.getByRole("button", { name: "Your first campaign in five minutes" }).click();
    await expect(wait).toHaveAttribute("aria-pressed", "false");
    await expect(panel.getByRole("link", { name: "Open email" })).toBeVisible();
    await canvas.getByRole("button", { name: "Your first campaign in five minutes" }).click();
    await expect(page.getByRole("complementary", { name: "Journey" })).toBeVisible();
  });

  test("journey checks: a failed check blocks Turn on until the path ends, then a person turns it on", async ({
    page,
  }) => {
    await open(page, "screens-messaging--journey-checks");
    const turnOn = page.getByRole("button", { name: "Turn on" });
    await expect(turnOn).toHaveAttribute("aria-disabled", "true");
    await expect(turnOn).toHaveAccessibleDescription("A failed check blocks turning it on.");
    await page.getByRole("button", { name: "Add an exit" }).click();
    await expect(page.getByText("Every path ends in an exit")).toBeVisible();
    await expect(turnOn).not.toHaveAttribute("aria-disabled", "true");
    await turnOn.click();
    const dialog = page.getByRole("dialog", { name: "Turn on Win back?" });
    await expect(dialog).toContainText("Enter now");
    await expect(dialog).toContainText("Then, a week");
    await dialog.getByRole("button", { name: "Turn on" }).click();
    await expect(dialog).toHaveCount(0);
  });

  test("messages of a newsletter: removing the chip brings the range back", async ({ page }) => {
    await open(page, "screens-infrastructure--messages-of-a-newsletter");
    const range = page.getByRole("group", { name: "Range" });
    await expect(range).toHaveCount(0);
    await page.getByRole("button", { name: /Remove/ }).click();
    await expect(range).toBeVisible();
  });

  test("review: Request changes sends the comment to the agent, which then holds the proposal", async ({
    page,
  }) => {
    await open(page, "screens-messaging--review");
    const card = page.getByRole("region", { name: "November product update" });
    await card.getByRole("button", { name: "Request changes" }).click();
    const dialog = page.getByRole("dialog", { name: "Request changes to November product update" });
    const send = dialog.getByRole("button", { name: "Send to Claude Code" });
    await expect(send).toBeDisabled();
    await dialog
      .getByRole("textbox", { name: "Comment for Claude Code, Ana Souza" })
      .fill("Move the import change to the top.");
    await send.click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByText("Sent to Claude Code, Ana Souza")).toBeVisible();
    await expect(card).toHaveCount(0);
    await page.getByRole("button", { name: "Waiting on an agent, 2" }).click();
    const waiting = page.getByRole("region", { name: "November product update" });
    await expect(waiting).toContainText("Changes requested, waiting for Claude Code");
    await expect(waiting).toContainText("Move the import change to the top.");
  });

  test("agent consent: the person picks the scopes and allows the connection", async ({ page }) => {
    await open(page, "screens-settings--agent-consent");
    const dialog = page.getByRole("dialog", { name: "Connect Claude Code to Acme" });
    await expect(dialog).toContainText("cannot approve");
    await expect(dialog.getByRole("checkbox", { name: /contacts:read:pii/ })).not.toBeChecked();
    await dialog.getByRole("checkbox", { name: /tests:send/ }).uncheck();
    await dialog.getByRole("button", { name: "Allow Claude Code" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByText("Claude Code, Ana Souza connected")).toBeVisible();
    await expect(page.getByText("4 scopes. Return to Claude Code.")).toBeVisible();
  });

  test("connect an agent: each client tab shows how to add the MCP server", async ({ page }) => {
    await open(page, "screens-settings--connect-agent");
    await expect(page.getByRole("figure", { name: "Terminal" })).toContainText("claude mcp add");
    await page.getByRole("link", { name: "Cursor" }).click();
    await expect(page.getByRole("figure", { name: ".cursor/mcp.json" })).toBeVisible();
    await page.getByRole("link", { name: "Other, through the API" }).click();
    await expect(page.getByRole("figure", { name: "OpenAPI" })).toBeVisible();
  });

  test("agent connection: Revoke asks once with the consequence", async ({ page }) => {
    await open(page, "screens-settings--agent-connection");
    await page.getByRole("button", { name: "Revoke connection" }).click();
    const dialog = page.getByRole("dialog", { name: "Revoke Claude Code, Ana Souza?" });
    await expect(dialog).toContainText("Its calls stop working at once.");
    await dialog.getByRole("button", { name: "Revoke connection" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByText("Revoked Claude Code, Ana Souza")).toBeVisible();
  });
  test("first run: the empty Overview leads to Connect a provider", async ({ page }) => {
    await open(page, "screens-infrastructure--first-run");
    await expect(page.getByRole("heading", { name: "No provider connected yet." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Connect a provider" })).toHaveAttribute(
      "href",
      "#settings/providers/connect",
    );
  });

  test("connect a provider: each access tab shows its way, then the checks name what is denied", async ({
    page,
  }) => {
    await open(page, "screens-settings--connect-provider");
    await expect(page.getByRole("figure", { name: "afluem.tf" })).toContainText("sts:ExternalId");
    await page.getByRole("radio", { name: /This instance's role/ }).check();
    await expect(page.getByRole("figure", { name: "afluem.tf" })).not.toContainText(
      "sts:ExternalId",
    );
    await page.getByRole("radio", { name: /Assume a role/ }).check();
    await page.getByRole("link", { name: "CloudFormation" }).click();
    await expect(page.getByRole("link", { name: "Open in CloudFormation" })).toHaveAttribute(
      "href",
      /param_ExternalId=afl-ext-4c1d9e7a2b6f/,
    );
    await page.getByRole("link", { name: "Manual" }).click();
    await expect(page.getByRole("figure", { name: "trust-policy.json" })).toBeVisible();
    await page.getByRole("button", { name: "Verify access" }).click();
    const checks = page.getByRole("region", { name: "Access check" });
    await expect(checks).toContainText("1 failed");
    await checks.getByRole("button", { name: "Verify again" }).click();
    await expect(checks).toContainText("0 failed");
    await checks.getByRole("button", { name: "Continue to discovery" }).click();
    await expect(page.getByRole("heading", { name: "Configuration sets" })).toBeVisible();
    await page.getByRole("button", { name: "Continue to the event stream" }).click();
    await page.getByRole("radio", { name: /EventBridge/ }).check();
    await expect(page.getByRole("figure", { name: "afluem-events.tf" })).toContainText(
      "event_bridge_destination",
    );
    await page.getByRole("button", { name: "Connect the event stream" }).click();
    await expect(
      page.getByRole("figure", { name: "Send one through the mailbox simulator" }),
    ).toBeVisible();
  });

  test("provider: Disconnect waits for the account ID", async ({ page }) => {
    await open(page, "screens-settings--provider");
    await page.getByRole("button", { name: "Disconnect" }).click();
    const dialog = page.getByRole("dialog", { name: "Disconnect Amazon SES, 123456789012?" });
    await expect(dialog).toContainText("Nothing changes in AWS");
    const confirm = dialog.getByRole("button", { name: "Disconnect" });
    await expect(confirm).toBeDisabled();
    await dialog
      .getByRole("textbox", { name: "Type 123456789012 to confirm" })
      .fill("123456789012");
    await confirm.click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByText("Disconnected Amazon SES, 123456789012")).toBeVisible();
  });
});
