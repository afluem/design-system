import { readFileSync } from "node:fs";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const stories = Object.values(read("../dist/index.json").entries).filter(
  (entry) => entry.type === "story",
);
const exceptions = read("./a11y-exceptions.json");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const theme of ["light", "dark"]) {
  test.describe(theme, () => {
    for (const story of stories) {
      test(story.id, async ({ page }) => {
        await page.goto(
          `iframe.html?viewMode=story&id=${story.id}&globals=theme:${theme};a11y.manual:!true`,
        );
        await page.locator("body.sb-show-main").waitFor();
        await page.locator("#storybook-root > *").first().waitFor({ state: "attached" });
        await page.evaluate(() => document.fonts.ready);

        await expect(page).toHaveScreenshot(`${story.id}-${theme}.png`, { fullPage: true });

        const allowed = exceptions
          .filter((item) => item.story === story.id && (!item.theme || item.theme === theme))
          .map((item) => item.rule);
        const { violations } = await new AxeBuilder({ page })
          .withTags(TAGS)
          .exclude("#storybook-docs")
          .disableRules(allowed)
          .analyze();
        expect(
          violations.map(
            (v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`,
          ),
        ).toEqual([]);
      });
    }
  });
}
