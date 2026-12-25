import { expect, type Page, test } from "@playwright/test";

const title = "Ten minute morning mobility";

// Keyboard only from here on: no clicks
async function schedule(page: Page, date: string) {
  await page.getByRole("button", { name: `Schedule ${title}` }).press("Enter");
  const dialog = page.getByRole("dialog", { name: "Schedule workout" });
  await dialog.getByRole("textbox", { name: "Date" }).fill(date);
  await dialog.getByRole("button", { name: "Add to my week" }).press("Enter");
  await expect(dialog).toBeHidden();
}

async function openWeek(page: Page) {
  await page.getByRole("tab", { name: "Library" }).press("ArrowRight");
  await expect(page.getByRole("tabpanel", { name: /My week/ })).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  // This inline script leaves the page once React has hydrated
  await expect(page.locator('[data-slot="preferences"] > script')).toHaveCount(
    0,
  );
});

test("filters the library by title and channel", async ({ page }) => {
  const search = page.getByRole("searchbox", { name: "Search titles" });
  const channel = page.getByRole("combobox", { name: "Channel" });
  await channel.pressSequentially("slow");
  await channel.press("Enter");
  await expect(page.getByText("2 workouts")).toBeVisible();
  await search.fill("yoga");
  await expect(page.getByText("No workouts match")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).press("Enter");
  await expect(page.getByText("12 workouts")).toBeVisible();
  await expect(search).toBeFocused();
});

test("needs a date and returns focus to the card", async ({ page }) => {
  const opener = page.getByRole("button", { name: `Schedule ${title}` });
  await opener.press("Enter");
  const date = page.getByRole("textbox", { name: "Date" });
  await page.getByRole("button", { name: "Add to my week" }).press("Enter");
  await expect(page.getByText("Choose a date.")).toBeVisible();
  await expect(date).toBeFocused();
  await expect(date).toHaveAccessibleDescription(/Choose a date/);
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

test("ticks off, reschedules, removes and restores", async ({ page }) => {
  await schedule(page, "30/12/2098");
  await openWeek(page);
  await expect(
    page.getByRole("heading", { name: "Tuesday, 30 December 2098" }),
  ).toBeVisible();

  const done = page.getByRole("checkbox", { name: `Done: ${title}` });
  await done.press("Space");
  await expect(done).toBeChecked();

  const actions = page.getByRole("button", { name: `Actions for ${title}` });
  await actions.press("Enter");
  await page.getByRole("menuitem", { name: "Reschedule" }).press("Enter");
  await page.getByRole("textbox", { name: "Date" }).fill("31/12/2098");
  await page.getByRole("button", { name: "Save changes" }).press("Enter");
  await expect(
    page.getByRole("heading", { name: "Wednesday, 31 December 2098" }),
  ).toBeVisible();
  await expect(actions).toBeFocused();

  await actions.press("Enter");
  await page.getByRole("menuitem", { name: "Remove" }).press("Enter");
  const confirm = page.getByRole("alertdialog");
  await expect(page.getByRole("menu")).toBeHidden();
  await confirm.getByRole("button", { name: "Remove workout" }).press("Enter");
  await expect(done).toBeHidden();
  await page.keyboard.press("F6");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Undo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(done).toBeChecked();
});

test("remembers the chosen theme", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "Dark theme" });
  await toggle.press("Enter");
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
});

test("goes from an empty week back to the library", async ({ page }) => {
  await openWeek(page);
  await page.getByRole("button", { name: "Browse the library" }).press("Enter");
  await expect(page.getByRole("tab", { name: "Library" })).toBeFocused();
  await expect(page.getByText("12 workouts")).toBeVisible();
});

test("shows a focus ring on every keyboard stop", async ({ page }) => {
  for (const name of [
    "Dark theme",
    "Library",
    "Search titles",
    "Channel",
    "Schedule Full body kettlebell flow",
  ]) {
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toHaveAccessibleName(name);
    await expect(focused).toHaveCSS("outline-style", "solid");
  }
});
