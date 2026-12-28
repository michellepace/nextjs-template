import { expect, test } from "@playwright/test";

test("opens the relic safe with the right code", async ({ page }) => {
  await page.goto("/dispensary");
  const shelves = page.getByRole("tree", { name: "Shelves" });
  await shelves.getByRole("treeitem", { name: /Wolfsbane/ }).focus();
  await page.keyboard.press("End");
  await page.keyboard.press("Space");
  const code = page.getByRole("textbox", { name: "Safe code" });
  await code.focus();
  await page.keyboard.type("9999");
  await expect(page.getByText("Something inside laughed")).toBeVisible();
  for (let digit = 0; digit < 4; digit += 1) {
    await page.keyboard.press("Backspace");
  }
  await page.keyboard.type("1313");
  await expect(code).toBeHidden();
  await expect(
    shelves.getByRole("treeitem", { name: /Relic safe/ }),
  ).toBeFocused();
  await expect(shelves.getByRole("img", { name: "Unlocked" })).toBeVisible();
});

test("restocks a medicine", async ({ page }) => {
  await page.goto("/dispensary");
  await page
    .getByRole("treeitem", { name: /Liquid moonlight/ })
    .getByText("Liquid moonlight")
    .click();
  await page.getByRole("button", { name: "More" }).click();
  await page.getByRole("button", { name: "Restock" }).click();
  await expect(page.getByText("6 ml restocked").first()).toBeVisible();
  await expect(
    page.getByRole("treeitem", { name: /Liquid moonlight/ }),
  ).toContainText("14");
});
