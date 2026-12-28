import { expect, test, type Page } from "@playwright/test";

const nav = (page: Page) => page.getByRole("navigation", { name: "Main" });

async function fillUpToSigning(page: Page) {
  await page.getByRole("textbox", { name: "Name" }).fill("Gerald");
  await page.getByRole("combobox", { name: "Species" }).click();
  await page.getByRole("option", { name: "Vampire" }).click();
  await page.getByRole("spinbutton", { name: "day" }).click();
  await page.keyboard.type("01021702");
  await page.getByRole("button", { name: "On to symptoms" }).click();
  await page.getByRole("textbox", { name: /matter/ }).fill("Leaking");
  await page.getByRole("button", { name: "Find a bed" }).click();
  await page.getByRole("option", { name: "Crypt 2" }).click();
  await page.getByRole("button", { name: "Check and sign" }).click();
  await page.getByRole("checkbox").click();
}

test("admits a patient with only the keyboard", async ({ page }) => {
  const { keyboard } = page;
  await page.goto("/admit");
  const name = page.getByRole("textbox", { name: "Name" });
  await name.focus();
  await keyboard.press("Enter");
  await expect(
    page.getByText("We need something to shout down the corridor."),
  ).toBeVisible();
  await expect(name).toBeFocused();

  await keyboard.type("Gerald Ooze");
  await keyboard.press("Tab");
  await expect(page.getByRole("combobox", { name: "Species" })).toBeFocused();
  await keyboard.press("ArrowDown");
  await expect(page.getByRole("option", { name: "Vampire" })).toBeVisible();
  await keyboard.type("vam");
  await keyboard.press("Enter");
  await keyboard.press("Tab");
  await keyboard.type("01022050");
  await keyboard.press("Enter");
  await expect(page.getByText(/That hasn't happened yet/)).toBeVisible();
  await keyboard.type("01021702");
  await keyboard.press("Enter");

  await expect(page.getByRole("form", { name: "Symptoms" })).toBeFocused();
  await keyboard.press("Tab");
  await keyboard.type("Leaking onto the carpet");
  await keyboard.press("Tab");
  await keyboard.type("sil");
  await expect(page.getByRole("option", { name: "Silver" })).toBeVisible();
  await keyboard.press("ArrowDown");
  await keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Remove Silver" }),
  ).toBeVisible();
  await keyboard.press("Escape");
  await page.getByRole("button", { name: "Find a bed" }).press("Enter");

  await expect(page.getByRole("form", { name: "Bed" })).toBeFocused();
  await page.getByRole("button", { name: "Check and sign" }).press("Enter");
  await expect(page.getByText(/Choose a bed/)).toBeVisible();
  await expect(page.getByRole("option", { name: "Sunroom 1" })).toBeDisabled();
  await keyboard.type("Crypt 2");
  await keyboard.press("Space");
  await page.getByRole("button", { name: "Check and sign" }).press("Enter");

  await page.getByRole("checkbox", { name: /isn't liable/ }).press("Space");
  await page.getByRole("button", { name: "Admit patient" }).press("Enter");
  await expect(page).toHaveURL("/patients/gerald-ooze");
  await expect(page.getByText("Vampire, 324 years, Crypt 2")).toBeVisible();
});

test("keeps the answers when going back a step", async ({ page }) => {
  await page.goto("/admit");
  await page.getByRole("textbox", { name: "Name" }).fill("Sluggy");
  await page.getByRole("combobox", { name: "Species" }).click();
  await page.getByRole("option", { name: "Slime" }).click();
  await page.getByRole("spinbutton", { name: "day" }).click();
  await page.keyboard.type("31102020");
  await page.getByRole("button", { name: "On to symptoms" }).click();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByRole("textbox", { name: "Name" })).toHaveValue(
    "Sluggy",
  );
  await expect(page.getByRole("combobox", { name: "Species" })).toHaveText(
    "Slime",
  );
});

test("a double press admits one patient, and the form starts afresh", async ({
  page,
}) => {
  await page.goto("/admit");
  await fillUpToSigning(page);
  await page.getByRole("button", { name: "Admit patient" }).dblclick();
  await expect(page).toHaveURL("/patients/gerald");

  await nav(page).getByRole("link", { name: "Patients" }).click();
  await expect(page.getByRole("link", { name: /Gerald/ })).toHaveCount(1);
  await nav(page).getByRole("link", { name: "Admit" }).click();
  await expect(page.getByRole("textbox", { name: "Name" })).toHaveValue("");
  await expect(page.getByText(/something to shout/)).toBeHidden();
});

test("asks for another bed when the chosen one has been taken", async ({
  page,
}) => {
  await page.goto("/admit");
  await fillUpToSigning(page);
  await nav(page).getByRole("link", { name: "Ward" }).click();
  await page.getByRole("gridcell", { name: /^Crypt 3: Tib/ }).press("Space");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Space");
  await expect(
    page.getByRole("gridcell", { name: /^Crypt 2: Tib/ }),
  ).toBeVisible();

  await nav(page).getByRole("link", { name: "Admit" }).click();
  await page.getByRole("button", { name: "Admit patient" }).click();
  await expect(page.getByRole("form", { name: "Bed" })).toBeVisible();
  await expect(page.getByText("That bed has just been taken")).toBeVisible();
  await expect(page.getByRole("option", { name: "Crypt 2" })).toBeHidden();
});
