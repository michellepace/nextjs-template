import { defineConfig, devices } from "@playwright/test";

const LOCAL_URL = "http://localhost:3100";
const baseURL = process.env.BASE_URL ?? LOCAL_URL;
const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

export default defineConfig({
  testDir: "./tests-e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ["html", { open: "never" }],
    process.env.CI ? ["github"] : ["list"],
  ],
  use: {
    baseURL,
    trace: "on-first-retry",
    ...(bypassSecret && {
      extraHTTPHeaders: {
        "x-vercel-protection-bypass": bypassSecret,
        "x-vercel-set-bypass-cookie": "true",
        "x-vercel-skip-toolbar": "1",
      },
    }),
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } }, // Chromium: no WebKit install
  ],
  // Production build, as on Vercel; port 3100 avoids `next dev` on 3000
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run build && npm start -- --port 3100",
        url: LOCAL_URL,
        timeout: 120_000,
      },
});
