import { expect, test, type Locator, type Page } from "@playwright/test";

const bed = (page: Page, name: RegExp) => page.getByRole("gridcell", { name });

async function centre(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("Not on screen");
  return { x: box.x + box.width / 2, y: box.y + box.height / 3 };
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("drags a patient to an empty bed", async ({ page }) => {
  const from = await centre(bed(page, /^Crypt 1: Count Aurelio/));
  const to = await centre(bed(page, /^Crypt 2: empty/));
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 8 });
  await page.mouse.up();

  await expect(bed(page, /^Crypt 2: Count Aurelio/)).toBeVisible();
  await expect(bed(page, /^Crypt 1: empty/)).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("drags a patient by touch", async ({ page, isMobile }) => {
  test.skip(!isMobile, "needs a touch screen");
  const from = await centre(bed(page, /^Crypt 1: Count Aurelio/));
  const to = await centre(bed(page, /^Crypt 2: empty/));
  const finger = await page.context().newCDPSession(page);
  await finger.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [from],
  });
  for (const part of [0.25, 0.5, 0.75, 1]) {
    await finger.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [
        {
          x: from.x + (to.x - from.x) * part,
          y: from.y + (to.y - from.y) * part,
        },
      ],
    });
  }
  await finger.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(bed(page, /^Crypt 2: Count Aurelio/)).toBeVisible();
});

test("moves a patient with the keyboard and explains a refusal", async ({
  page,
}) => {
  await expect(async () => {
    await bed(page, /^Crypt 1: Count Aurelio/).press("Space");
    await expect(page.getByText(/Picked up Count Aurelio/)).toBeAttached({
      timeout: 500,
    });
  }).toPass();
  for (const key of ["ArrowDown", "ArrowDown", "Space"]) {
    await page.keyboard.press(key);
  }
  await expect(
    page.getByText(/Sunroom 1 won't do: sunrise is fatal/).first(),
  ).toBeVisible();

  for (const key of ["ArrowUp", "Space"]) await page.keyboard.press(key);
  await expect(bed(page, /^Lagoon 1: Count Aurelio/)).toBeFocused();
});

test("opens a patient and moves them from the drawer", async ({ page }) => {
  await bed(page, /^Crypt 1: Count Aurelio/).click();
  const drawer = page.getByRole("dialog", { name: "Count Aurelio" });
  await expect(drawer).toBeVisible();
  await drawer.getByRole("button", { name: "Move bed" }).click();
  await expect(drawer).toBeHidden();
  await bed(page, /^Crypt 2: empty/).click();
  await expect(bed(page, /^Crypt 2: Count Aurelio/)).toBeVisible();
});

test("raises alarms as the night goes on", async ({ page }) => {
  await page.getByRole("button", { name: "Shift actions" }).click();
  await page.getByRole("menuitem", { name: "Skip 2 hours" }).click();
  await expect(
    page.getByText("Blip has absorbed a nurse's shoe").first(),
  ).toBeVisible();
  await page.getByRole("button", { name: /alarms/i }).click();
  await expect(
    page.getByRole("dialog").getByText("Wisp Ellery is fading"),
  ).toBeVisible();
});

test("finds a patient from the command palette", async ({ page }) => {
  await page.keyboard.press("ControlOrMeta+k");
  await page.keyboard.type("nef");
  await expect(
    page.getByRole("option", { name: /Neferu the Lesser/ }),
  ).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Neferu the Lesser" }),
  ).toBeVisible();
});

test("closes the drawer when leaving the ward", async ({ page }) => {
  await bed(page, /^Crypt 1: Count Aurelio/).click();
  await page.getByRole("link", { name: "Open chart" }).click();
  await expect(page).toHaveURL("/patients/count-aurelio");
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Ward" })
    .click();
  await expect(bed(page, /^Crypt 1: Count Aurelio/)).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("gives up a move when leaving the ward", async ({ page }) => {
  const nav = page.getByRole("navigation", { name: "Main" });
  await bed(page, /^Crypt 1: Count Aurelio/).click();
  await page.getByRole("button", { name: "Move bed" }).click();
  await expect(page.getByText("Moving Count Aurelio.")).toBeVisible();
  await nav.getByRole("link", { name: "Patients" }).click();
  await page.getByRole("link", { name: /Count Aurelio/ }).click();
  await page.getByRole("button", { name: "Discharge" }).click();
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Discharge" })
    .click();
  await expect(page).toHaveURL("/patients");

  await nav.getByRole("link", { name: "Ward" }).click();
  await bed(page, /^Belfry 2: Maud/).click();
  await expect(page.getByRole("dialog", { name: "Maud Harrow" })).toBeVisible();
});

test("a drop on the bottom bar puts the patient back", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "only phones have the bottom bar");
  const nav = page.getByRole("navigation", { name: "Main" });
  const hidden = bed(page, /^Lagoon 1: empty/);
  const bar = await centre(nav);
  const target = await centre(hidden);
  await page.evaluate((distance) => {
    window.scrollBy(0, distance);
  }, target.y - bar.y);
  await expect
    .poll(async () => Math.abs((await centre(hidden)).y - bar.y))
    .toBeLessThan(5);

  const from = await centre(bed(page, /^Crypt 1: Count Aurelio/));
  const to = { x: target.x, y: bar.y };
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 8 });
  await page.mouse.up();
  await expect(page.getByText("Count Aurelio stays put.")).toBeAttached();
  await expect(bed(page, /^Crypt 1: Count Aurelio/)).toBeVisible();
});
