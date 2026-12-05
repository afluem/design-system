import { defineConfig } from "@playwright/test";

const port = 6007;

export default defineConfig({
  testDir: "tests",
  snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
  outputDir: "test-results",
  fullyParallel: true,
  workers: "100%",
  forbidOnly: true,
  retries: 0,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  expect: {
    toHaveScreenshot: { animations: "disabled", caret: "hide", scale: "css", threshold: 0.02 },
  },
  use: {
    baseURL: `http://127.0.0.1:${port}/`,
    browserName: "chromium",
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  },
  projects: [
    { name: "desktop" },
    {
      name: "phone",
      grep: /light (react-shell--|react-lists--)/,
      use: { viewport: { width: 375, height: 740 }, hasTouch: true },
    },
  ],
  webServer: {
    command: "node tests/serve.mjs",
    env: { PORT: String(port) },
    url: `http://127.0.0.1:${port}/index.json`,
    reuseExistingServer: false,
  },
});
