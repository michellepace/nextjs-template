import { expect, test } from "@playwright/test";

test("puts someone on the rota", async ({ page }) => {
  await page.goto("/on-call");
  await page.getByRole("gridcell", { name: /20 November 2026/ }).click();
  await page.getByRole("radio", { name: "Hobb" }).press("Space");
  await expect(
    page.getByRole("gridcell", { name: /20 November 2026, Hobb on call/ }),
  ).toBeVisible();
});

test("pages whoever is on call tonight", async ({ page }) => {
  await page.goto("/on-call");
  await page.getByRole("button", { name: /Page now/ }).click();
  await expect(page.getByRole("button", { name: /Ringing/ })).toBeVisible();
  await expect(
    page.getByText("Dr Ada Mortlock is on the way").first(),
  ).toBeVisible();
});
