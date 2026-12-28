import { expect, test, type Page } from "@playwright/test";

function dayList(page: Page, position: number) {
  return page
    .getByRole("group", { name: /^Workouts,/ })
    .getByRole("list")
    .nth(position);
}

async function openWeek(page: Page, name: "Next week" | "Last week") {
  await page.goto("/");
  await page
    .getByRole("button", {
      name: name === "Next week" ? "Next week" : "Previous week",
    })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
}

test("a ticked workout is still done after leaving and coming back", async ({
  page,
}) => {
  await openWeek(page, "Next week");
  const workout = page.getByRole("checkbox").first();
  await workout.click();
  await expect(workout).toBeChecked();
  await expect(page.getByText(/^1 of \d+ workouts done$/)).toBeVisible();

  await openWeek(page, "Next week");
  await expect(page.getByRole("checkbox").first()).toBeChecked();
});

test("a workout is added to a day from a YouTube link", async ({ page }) => {
  await openWeek(page, "Next week");
  await expect(dayList(page, 6).getByRole("listitem")).toHaveCount(0);
  await page.getByRole("button", { name: /^Add a workout to Sunday/ }).click();

  const sheet = page.getByRole("dialog", { name: "Add a workout" });
  await sheet.getByRole("tab", { name: "YouTube link" }).click();
  await sheet.getByRole("button", { name: "Add workout" }).click();
  await expect(sheet.getByText(/isn’t a YouTube video link/)).toBeVisible();

  await sheet
    .getByRole("textbox", { name: "YouTube link" })
    .fill("https://youtu.be/dQw4w9WgXcQ");
  await expect(sheet.getByText(/Leg Day Express/)).toBeVisible();
  await sheet.getByRole("radio", { name: "HIIT" }).click();
  await sheet.getByRole("button", { name: "Add workout" }).click();

  await expect(sheet).toBeHidden();
  await expect(dayList(page, 6)).toContainText("Leg Day Express");
  await expect(dayList(page, 6)).toContainText("HIIT");
});

test("a workout is dragged to another day, then put back", async ({ page }) => {
  await openWeek(page, "Next week");
  const wednesday = dayList(page, 2);
  const thursday = dayList(page, 3);
  await expect(wednesday.getByRole("listitem")).toHaveCount(2);
  await expect(thursday.getByRole("listitem")).toHaveCount(1);
  await thursday.scrollIntoViewIfNeeded();

  const handle = await wednesday
    .getByRole("button", { name: /^Move / })
    .last()
    .boundingBox();
  const target = await thursday.boundingBox();
  if (!handle || !target) throw new Error("The days are not on the page");
  await page.mouse.move(
    handle.x + handle.width / 2,
    handle.y + handle.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(target.x + 40, target.y + 40, { steps: 12 });
  await page.mouse.up();
  await expect(wednesday.getByRole("listitem")).toHaveCount(1);
  await expect(thursday.getByRole("listitem")).toHaveCount(2);

  await page.getByRole("button", { name: "Undo" }).click();
  await expect(wednesday.getByRole("listitem")).toHaveCount(2);
});

test("a workout moves from its menu", async ({ page }) => {
  await openWeek(page, "Next week");
  await dayList(page, 1)
    .getByRole("button", { name: /^Options/ })
    .click();
  await page.getByRole("menuitem", { name: "Move to", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Sunday/ }).click();
  await expect(dayList(page, 6).getByRole("listitem")).toHaveCount(1);
});

test("a workout moves with only the keyboard, and keeps focus", async ({
  page,
}) => {
  await openWeek(page, "Next week");
  await dayList(page, 1)
    .getByRole("button", { name: /^Move / })
    .focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Space");
  await expect(dayList(page, 1).getByRole("listitem")).toHaveCount(0);
  await expect(page.locator(":focus")).toHaveAccessibleName(
    /^Move .*Wednesday$/,
  );
});

test("a workout from the library is scheduled on several days", async ({
  page,
}) => {
  await page.goto("/library");
  await page
    .getByRole("button", { name: /^Schedule / })
    .first()
    .click();
  const sheet = page.getByRole("dialog", { name: "Schedule workout" });
  await sheet.getByRole("button", { name: "Next month" }).click();
  for (const day of [10, 11])
    await sheet
      .getByRole("gridcell", { name: new RegExp(`\\b${String(day)} `) })
      .click();
  await sheet.getByRole("button", { name: "Add to 2 days" }).click();
  await expect(sheet).toBeHidden();
  await expect(
    page.getByText("Added to 2 days", { exact: true }),
  ).toBeVisible();
});

test("progress follows what is ticked on the plan", async ({ page }) => {
  await openWeek(page, "Last week");
  const workout = dayList(page, 0).getByRole("checkbox").first();
  const wasDone = await workout.isChecked();
  await workout.click();

  await page.getByRole("link", { name: "Progress" }).click();
  await page
    .getByRole("listbox", { name: "Minutes done each day" })
    .getByRole("option")
    .first()
    .click();
  await expect(
    page
      .getByRole("region", { name: "Chosen day" })
      .getByRole("listitem")
      .first(),
  ).toContainText(wasDone ? "Not done" : /· Done/);
});

test("a library workout added from another week lands in that week", async ({
  page,
}) => {
  await openWeek(page, "Next week");
  await page.getByRole("button", { name: "Add workout" }).click();
  const sheet = page.getByRole("dialog", { name: "Add a workout" });
  await sheet.getByRole("option", { name: /One Kettlebell/ }).click();
  await sheet.getByRole("button", { name: "Add 1 workout" }).click();
  await expect(dayList(page, 0)).toContainText("One Kettlebell");
});

test("a long title never makes the page scroll sideways", async ({ page }) => {
  await page.addInitScript(() => {
    const saved = localStorage.getItem("pressplay");
    if (saved)
      localStorage.setItem(
        "pressplay",
        saved.replaceAll(
          "Pilates Core: The Slow Hundred",
          "Ganzkörperkrafttraining".repeat(4),
        ),
      );
  });
  await page.setViewportSize({ width: 320, height: 640 });
  await openWeek(page, "Next week");
  await page.getByRole("checkbox").first().click();
  for (const path of ["/", "/library", "/progress"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    expect(sideways, path).toBeLessThanOrEqual(0);
  }
  await page.goto("/library");
  await page
    .getByRole("button", { name: /^Schedule / })
    .first()
    .click();
  await expect(
    page.getByRole("gridcell", { name: /^Sunday/ }).first(),
  ).toBeInViewport({ ratio: 1 });
});

test("two open tabs keep each other's changes", async ({ page, context }) => {
  await openWeek(page, "Next week");
  const other = await context.newPage();
  await openWeek(other, "Next week");

  await page.getByRole("checkbox").first().click();
  await expect(other.getByRole("checkbox").first()).toBeChecked();
  await other.getByRole("checkbox").last().click();
  await expect(page.getByRole("checkbox").last()).toBeChecked();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
});
