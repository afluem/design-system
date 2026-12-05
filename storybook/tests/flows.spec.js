import { expect, test } from "@playwright/test";

const open = async (page, id) => {
  await page.goto(`iframe.html?viewMode=story&id=${id}&globals=theme:light;a11y.manual:!true`);
  await page.locator("body.sb-show-main").waitFor();
  await page.locator("#storybook-root > *").first().waitFor({ state: "attached" });
};

test.describe("flows", () => {
  test("sidebar: the highlight follows the pointer across links and leaves with it", async ({
    page,
  }) => {
    await open(page, "react-shell--console");
    const nav = page.getByRole("navigation", { name: "Messaging" });
    const highlight = nav.locator(".af-nav-highlight");
    await expect(highlight).not.toHaveAttribute("data-visible");
    const newsletters = nav.getByRole("link", { name: "Newsletters" });
    await newsletters.hover();
    await expect(highlight).toHaveAttribute("data-visible", "");
    await expect
      .poll(async () => (await highlight.boundingBox())?.y)
      .toBe((await newsletters.boundingBox())?.y);
    const contacts = nav.getByRole("link", { name: "Contacts" });
    await contacts.hover();
    await expect
      .poll(async () => (await highlight.boundingBox())?.y)
      .toBe((await contacts.boundingBox())?.y);
    await page.mouse.move(800, 400);
    await expect(highlight).not.toHaveAttribute("data-visible");
  });

  test("sidebar: [ folds it into a rail of page icons and back, and the search button opens the command menu", async ({
    page,
  }) => {
    await open(page, "react-shell--console");
    await page.evaluate(() => window.localStorage.removeItem("af-sidebar-rail"));
    const shell = page.locator(".af-shell--app");
    const nav = page.getByRole("navigation", { name: "Messaging" });
    await page.keyboard.press("[");
    await expect(shell).toHaveAttribute("data-rail", "true");
    await expect(nav.getByRole("link", { name: "Newsletters" })).toBeVisible();
    expect((await page.locator(".af-shell--app > .af-sidebar").boundingBox())?.width).toBe(60);
    await page.getByRole("button", { name: "Unfold the sidebar" }).click();
    await expect(shell).not.toHaveAttribute("data-rail");
    await page.getByRole("button", { name: /Search or jump to/ }).click();
    await expect(page.getByRole("dialog", { name: /Command menu/ })).toBeVisible();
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

  for (const [width, height] of [
    [1280, 1000],
    [375, 740],
  ]) {
    test(`shell at ${width}x${height}: a short page fits the window, with no sideways scroll`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await open(page, "react-shell--console");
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
});
