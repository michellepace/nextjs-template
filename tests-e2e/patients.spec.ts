import { expect, test } from "@playwright/test";

test("searches and filters the patient list", async ({ page }) => {
  await page.goto("/patients");
  await page.getByRole("radio", { name: "Critical" }).click();
  await expect(page.getByRole("link", { name: /Maud Harrow/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Blip/ })).toBeHidden();
  await page.getByRole("searchbox", { name: "Search" }).fill("dragon");
  await expect(page.getByRole("link", { name: /Maud Harrow/ })).toBeHidden();
});

test("prescribes a medicine within its limit", async ({ page }) => {
  await page.goto("/patients/maud-harrow");
  await page.getByRole("button", { name: "Prescribe" }).click();
  const dialog = page.getByRole("dialog", { name: /Prescribe for/ });
  await dialog.getByRole("button", { name: "Prescribe" }).click();
  await expect(
    dialog.getByRole("combobox", { name: "Medicine" }),
  ).toBeFocused();
  await expect(dialog).toBeVisible();

  await dialog.getByRole("combobox", { name: "Medicine" }).fill("wolf");
  await page.getByRole("option", { name: /Wolfsbane tincture/ }).click();
  await dialog.getByRole("button", { name: "Prescribe" }).click();
  await expect(dialog).toBeHidden();
  await page.getByRole("tab", { name: "Treatment" }).click();
  await expect(
    page.getByRole("tabpanel").getByText("Wolfsbane tincture"),
  ).toBeVisible();
});

test("adds a note to the chart history", async ({ page }) => {
  await page.goto("/patients/maud-harrow");
  await page.getByRole("tab", { name: "Notes" }).click();
  await page.getByRole("textbox", { name: "Note" }).fill("Ate the clipboard.");
  await page.getByRole("button", { name: "Add note" }).click();
  await expect(page.getByRole("list", { name: "Chart history" })).toContainText(
    "Ate the clipboard.",
  );
});

test("asks before discharging a patient", async ({ page }) => {
  await page.goto("/patients/maud-harrow");
  await page.getByRole("button", { name: "Discharge" }).click();
  const question = page.getByRole("alertdialog", {
    name: "Discharge Maud Harrow?",
  });
  await question.getByRole("button", { name: "Keep them in" }).click();
  await expect(question).toBeHidden();

  await page.getByRole("button", { name: "Discharge" }).click();
  await question.getByRole("button", { name: "Discharge" }).click();
  await expect(page).toHaveURL("/patients");
  await expect(page.getByRole("link", { name: /Maud Harrow/ })).toBeHidden();
});
