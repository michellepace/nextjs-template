import { expect, test } from "@playwright/test";

test("visitor sees how to get started", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /get started/i }),
  ).toBeVisible();
});
