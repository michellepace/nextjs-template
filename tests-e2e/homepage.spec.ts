import { expect, test } from "@playwright/test";

test("visitor can turn the bookmark on", async ({ page }) => {
  await page.goto("/");

  const bookmark = page.getByRole("button", { name: "Bookmark" });
  await expect(bookmark).toHaveAttribute("aria-pressed", "false");

  await bookmark.click();

  await expect(bookmark).toHaveAttribute("aria-pressed", "true");
});
