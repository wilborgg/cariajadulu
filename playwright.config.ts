import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3129";

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "**/*.spec.ts",
  workers: 2,
  timeout: 90_000,
  expect: { timeout: 10_000 },
  retries: 0,
  reporter: "list",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL ?? (process.platform === "win32" ? "msedge" : undefined),
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: (process.env.PLAYWRIGHT_PRODUCTION === "1" ? "npm run start" : "npm run dev") + " -- --hostname 127.0.0.1 --port 3129",
    url: baseURL,
    env: { YOUTUBE_API_KEY: "", NEXT_TELEMETRY_DISABLED: "1" },
    timeout: 120_000,
  },
});
