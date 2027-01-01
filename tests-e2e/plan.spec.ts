import { expect, type Locator, type Page, test } from "@playwright/test";

const WEDNESDAY = new Date("2026-12-30T09:00:00");
const JUST_BEFORE_THURSDAY = new Date("2026-12-30T23:59:30");
const NEXT_MONDAY = new Date("2027-01-04T09:00:00");
const HIIT = "30 MIN Full Body HIIT Workout (No Equipment)";
const UPPER_BODY = "Upper Body STRENGTH workout // With Dumbbells";
const STRETCH = "15 MIN FULL BODY STRETCH & COOL DOWN ROUTINE";
const YIN_YOGA = "60 Min Yin Yoga";
const NEW_WORKOUT = "New YouTube workout";

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(WEDNESDAY);
  await page.context().route(/ytimg\.com/, (route) => route.abort());
  await page
    .context()
    .route(/youtube\.com/, (route) => route.fulfill({ body: "YouTube" }));
  await page.goto("/");
});

interface Point {
  x: number;
  y: number;
}

function day(page: Page, name: string): Locator {
  return page.getByRole("region", { name, exact: true });
}

function workoutsIn(section: Locator): Locator {
  return section.getByRole("link");
}

function workout(section: Locator, workoutTitle: string): Locator {
  return section.getByRole("link", { name: workoutTitle });
}

function handleFor(section: Locator, workoutTitle: string): Locator {
  return section.getByRole("button", { name: `Reorder ${workoutTitle}` });
}

function optionsFor(section: Locator, workoutTitle: string): Locator {
  return section.getByRole("button", { name: `Options for ${workoutTitle}` });
}

function doneWorkout(section: Locator, workoutTitle: string): Locator {
  return workout(section, `${workoutTitle} done`);
}

async function chooseOption(
  section: Locator,
  workoutTitle: string,
  option: string,
): Promise<void> {
  await optionsFor(section, workoutTitle).click();
  const options = section.page().getByRole("dialog", { name: workoutTitle });
  await options.getByRole("button", { name: option, exact: true }).click();
  await expect(options).toBeHidden();
}

async function chartsToLandOn(page: Page, weeksFromNow: number): Promise<void> {
  const pageOfThisWeek = 52;
  await expect
    .poll(() =>
      page
        .locator("[data-slot=carousel-viewport]")
        .evaluate((viewport) => viewport.scrollLeft / viewport.clientWidth),
    )
    .toBe(pageOfThisWeek + weeksFromNow);
}

async function centreOf(locator: Locator): Promise<Point> {
  const box = await locator.boundingBox();
  if (!box) throw new Error("Element has no box");
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

async function bottomOf(locator: Locator): Promise<Point> {
  const { x, y } = await centreOf(locator);
  const box = await locator.boundingBox();
  return { x, y: y + (box?.height ?? 0) / 2 };
}

async function dragWithMouse(from: Locator, to: Point): Promise<void> {
  const { mouse } = from.page();
  await from.hover();
  await mouse.down();
  const { x, y } = to;
  await mouse.move(x, y, { steps: 10 });
  await mouse.up();
}

interface Slide {
  from: Point;
  to: Point;
  thenBackTo?: Point;
}

async function slideFinger(
  page: Page,
  { from, to, thenBackTo }: Slide,
): Promise<void> {
  const session = await page.context().newCDPSession(page);
  const touch = (
    type: "touchStart" | "touchMove" | "touchEnd",
    touchPoints: Point[],
  ) => session.send("Input.dispatchTouchEvent", { type, touchPoints });

  const moveBetween = async (start: Point, end: Point) => {
    for (let step = 1; step <= 10; step++) {
      const progress = step / 10;
      await touch("touchMove", [
        {
          x: start.x + (end.x - start.x) * progress,
          y: start.y + (end.y - start.y) * progress,
        },
      ]);
    }
  };

  await touch("touchStart", [from]);
  await moveBetween(from, to);
  if (thenBackTo) await moveBetween(to, thenBackTo);
  await touch("touchEnd", []);
}

test("opens at today", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "This week",
  );
  await expect(page.getByText("28 Dec – 3 Jan")).toBeVisible();
  await expect(day(page, "Today")).toBeInViewport();
});

test("a chart day brings its workouts into view", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Desktops show the whole week at once");
  const monday = day(page, "Monday");
  await expect(monday).not.toBeInViewport();
  await page.getByRole("button", { name: /^Monday 28 December/ }).click();
  await expect(monday).toBeInViewport({ ratio: 1 });

  await page.getByRole("button", { name: /^Wednesday 30 December/ }).click();
  await expect(monday).not.toBeInViewport();
});

test("a page left open overnight on Sunday moves on to the new week", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Next week" }).click();
  await expect(page.getByText("4 – 10 Jan")).toBeVisible();

  await page.clock.setFixedTime(NEXT_MONDAY);
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This week 4 – 10 Jan",
  );
});

test("a page watched past midnight moves on to the new day", async ({
  page,
}) => {
  await page.clock.setSystemTime(JUST_BEFORE_THURSDAY);
  await page.clock.runFor(2 * 60_000);
  await expect(workoutsIn(day(page, "Today"))).toContainText([
    "40 Minute Stretch Routine",
  ]);
});

test("the add dialog totals the day as workouts come and go", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Add to Sunday" }).click();
  const dialog = page.getByRole("dialog", { name: "Add to Sunday" });
  const total = dialog.getByRole("paragraph").first();
  const yinYoga = dialog.getByRole("button", { name: YIN_YOGA });
  await expect(total).toBeEmpty();

  await yinYoga.click();
  await expect(total).toHaveText("59:31");

  await yinYoga.click();
  await expect(total).toBeEmpty();
});

test("a workout can be moved to a day that has passed", async ({ page }) => {
  await chooseOption(day(page, "Today"), HIIT, "Tuesday 29 December");
  await expect(workout(day(page, "Tuesday"), HIIT)).toBeVisible();
  await expect(workout(day(page, "Today"), HIIT)).toBeHidden();
});

test("a workout can be marked done, and not done again", async ({ page }) => {
  const today = day(page, "Today");
  await chooseOption(today, HIIT, "Mark done");
  await expect(doneWorkout(today, HIIT)).toBeVisible();

  await chooseOption(today, HIIT, "Mark not done");
  await expect(doneWorkout(today, HIIT)).toBeHidden();
  await expect(workout(today, HIIT)).toBeVisible();
});

test("changes last between screens, and a reload starts afresh", async ({
  page,
}) => {
  const today = day(page, "Today");
  await chooseOption(today, HIIT, "Mark done");
  await page.getByRole("link", { name: "Library" }).click();
  await expect(page.getByRole("heading", { name: "Library" })).toBeVisible();
  await page.getByRole("link", { name: "Plan" }).click();
  await expect(doneWorkout(today, HIIT)).toBeVisible();

  await page.reload();
  await expect(workout(today, HIIT)).toBeVisible();
  await expect(doneWorkout(today, HIIT)).toBeHidden();
});

test("adding several workouts plans them in the order chosen", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Add to Sunday" }).click();
  const dialog = page.getByRole("dialog", { name: "Add to Sunday" });

  await dialog.getByRole("button", { name: "hiit", exact: true }).click();
  await expect(dialog.getByRole("button", { name: YIN_YOGA })).toBeHidden();
  await expect(dialog.getByRole("button", { name: HIIT })).toContainText(
    "planned today",
  );
  await dialog.getByRole("button", { name: HIIT }).click();
  await dialog.getByRole("button", { name: "hiit", exact: true }).click();
  await dialog.getByRole("textbox").fill("yin yoga");
  await dialog.getByRole("button", { name: YIN_YOGA }).click();
  await dialog.getByRole("button", { name: "Done", exact: true }).click();

  await expect(dialog).toBeHidden();
  await expect(workoutsIn(day(page, "Sunday"))).toContainText([HIIT, YIN_YOGA]);
});

test("one visit can add workouts to several days", async ({ page }) => {
  await page.getByRole("button", { name: "Add to Today" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName("Add to today");
  await dialog.getByRole("button", { name: YIN_YOGA }).click();
  await dialog.getByRole("button", { name: "Sunday 3 January" }).click();
  await expect(dialog).toHaveAccessibleName("Add to Sunday");
  await dialog.getByRole("button", { name: YIN_YOGA }).click();
  await dialog.getByRole("button", { name: "Done", exact: true }).click();

  await expect(workoutsIn(day(page, "Today"))).toHaveCount(4);
  await expect(workoutsIn(day(page, "Sunday"))).toHaveCount(1);

  await page.getByRole("button", { name: "Add to Today" }).click();
  await expect(dialog).toHaveAccessibleName("Add to today");
});

test.describe("adding from YouTube", () => {
  const NEW_LINK = "https://youtu.be/dQw4w9WgXcQ?si=shared";

  test("a copied link only needs a type, which can be corrected", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.evaluate(
      (link) => navigator.clipboard.writeText(link),
      NEW_LINK,
    );
    await page.getByRole("button", { name: "Add to Sunday" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "Paste" }).click();
    await dialog.getByRole("button", { name: "pilates", exact: true }).click();
    await dialog.getByRole("button", { name: "hiit", exact: true }).click();
    await dialog.getByRole("button", { name: "Done", exact: true }).click();

    const added = workoutsIn(day(page, "Sunday"));
    await expect(added).toHaveCount(1);
    await expect(added).toContainText(NEW_WORKOUT);
    await expect(added).toContainText("hiit");
    await expect(added).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    );
  });

  test("a link to a saved workout finds it", async ({ page }) => {
    await page.getByRole("button", { name: "Add to Sunday" }).click();
    const dialog = page.getByRole("dialog");
    const searchOrLink = dialog.getByRole("textbox");
    await searchOrLink.fill("https://example.com");
    await expect(dialog.getByRole("status")).toContainText("No matches");

    await searchOrLink.fill("https://www.youtube.com/watch?v=zBTz636KeMA");
    await dialog.getByRole("button", { name: HIIT }).click();
    await dialog.getByRole("button", { name: "Done", exact: true }).click();

    await expect(workoutsIn(day(page, "Sunday"))).toContainText([HIIT]);
  });
});

test("a workout opens on YouTube", async ({ page, isMobile }) => {
  const youTubeTab = page.context().waitForEvent("page");
  const hiit = workout(day(page, "Today"), HIIT);
  await (isMobile ? hiit.tap() : hiit.click());
  expect((await youTubeTab).url()).toContain("watch?v=zBTz636KeMA");
});

test("removing a workout leaves the rest of its day", async ({ page }) => {
  const today = day(page, "Today");
  await optionsFor(today, UPPER_BODY).click();
  await page.getByRole("button", { name: "Remove from plan" }).click();
  await expect(workoutsIn(today)).toHaveCount(2);
  await expect(workoutsIn(today)).toContainText([HIIT, STRETCH]);

  await expect(
    today.getByRole("button", { name: "Add to Today" }),
  ).toBeFocused();
});

test("a done workout moved to a later day is to do again", async ({ page }) => {
  const today = day(page, "Today");
  const thursday = day(page, "Thursday");
  await chooseOption(today, HIIT, "Mark done");
  await chooseOption(today, HIIT, "Thursday 31 December");
  await expect(workout(thursday, HIIT)).toBeVisible();
  await expect(doneWorkout(thursday, HIIT)).toBeHidden();
});

test("a workout can be moved to next week", async ({ page }) => {
  const today = day(page, "Today");
  await optionsFor(today, HIIT).click();
  await page.getByRole("button", { name: "Wednesday 6 January" }).click();
  await expect(workoutsIn(today)).toHaveCount(2);
  await expect(workoutsIn(today)).toContainText([UPPER_BODY, STRETCH]);

  await page.getByRole("button", { name: "Next week" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Next week",
  );
  await expect(workoutsIn(day(page, "Wednesday"))).toContainText([HIIT]);
});

test("the keyboard can reorder a day", async ({ page }) => {
  const today = day(page, "Today");
  await handleFor(today, HIIT).focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Space");

  await expect(workoutsIn(today)).toContainText([UPPER_BODY, HIIT, STRETCH]);
  await expect(handleFor(today, HIIT)).toBeFocused();
});

test("closing the options returns to the workout", async ({ page }) => {
  const options = optionsFor(day(page, "Today"), HIIT);
  await options.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: HIIT })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(options).toBeFocused();
});

test("one press goes back to today from any week", async ({
  page,
  isMobile,
}) => {
  await page.getByRole("button", { name: "Next week" }).click();
  await page.getByRole("button", { name: "Next week" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "In 2 weeks",
  );
  await chartsToLandOn(page, 2);
  await page.getByRole("button", { name: "Today", exact: true }).click();
  await expect(day(page, "Today")).toBeInViewport();
  if (isMobile) await expect(day(page, "Monday")).not.toBeInViewport();
});

test("going back to today keeps the keyboard's place", async ({ page }) => {
  await page.getByRole("button", { name: "Next week" }).click();
  await chartsToLandOn(page, 1);
  await page.getByRole("button", { name: "Today", exact: true }).focus();
  await page.keyboard.press("Enter");

  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toContainText("This week");
  await expect(heading).toBeFocused();
});

test("the add sheet fits above a phone's keyboard", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Desktops have no on-screen keyboard");
  await page.getByRole("button", { name: "Add to Sunday" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("textbox").click();
  const topOfKeyboard = await page.evaluate((keyboardHeight) => {
    const height = window.innerHeight - keyboardHeight;
    Object.defineProperty(window.visualViewport, "height", { value: height });
    window.visualViewport?.dispatchEvent(new Event("resize"));
    return height;
  }, 336);

  await expect
    .poll(async () => (await bottomOf(dialog)).y)
    .toBeLessThanOrEqual(topOfKeyboard);
  await expect(dialog.getByRole("heading").first()).toBeInViewport({
    ratio: 1,
  });
});

test.describe("on a phone held sideways", () => {
  test.skip(({ isMobile }) => !isMobile, "Desktops are taller");
  test.use({ viewport: { width: 863, height: 300 } });

  test("every option can be scrolled to", async ({ page }) => {
    await chooseOption(day(page, "Today"), STRETCH, "Remove from plan");
    await expect(workout(day(page, "Today"), STRETCH)).toBeHidden();
  });

  test("a new video can be given a type", async ({ page }) => {
    await page.getByRole("button", { name: "Add to Sunday" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("textbox").fill("https://youtu.be/dQw4w9WgXcQ");
    const type = dialog.getByRole("button", { name: "hiit", exact: true });
    await type.scrollIntoViewIfNeeded();

    const { y } = await centreOf(type);
    const dialogBottom = await bottomOf(dialog);
    expect(y).toBeLessThan(dialogBottom.y);
    await type.click();
    await expect(type).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("dragging with a mouse", () => {
  test.skip(({ isMobile }) => isMobile, "Phones drag with a finger");

  test("anywhere on a workout moves it, without opening it", async ({
    page,
  }) => {
    const today = day(page, "Today");
    const thursday = day(page, "Thursday");
    let openedTabs = 0;
    page.on("popup", () => openedTabs++);

    await dragWithMouse(
      workout(today, HIIT),
      await centreOf(workoutsIn(thursday)),
    );

    await expect(workoutsIn(today)).toHaveCount(2);
    await expect(workoutsIn(thursday)).toHaveCount(2);
    await expect(workout(thursday, HIIT)).toBeVisible();
    expect(openedTabs).toBe(0);
  });

  test.describe("on a wide screen", () => {
    test.use({ viewport: { width: 1800, height: 900 } });

    test("letting go beside the chart drops on its nearest day", async ({
      page,
    }) => {
      const chart = page.locator("[data-slot=carousel-viewport]");
      const { y } = await centreOf(chart);
      const box = await chart.boundingBox();
      const besideSunday = { x: (box?.x ?? 0) + (box?.width ?? 0) + 60, y };
      await dragWithMouse(workout(day(page, "Today"), HIIT), besideSunday);

      await expect(workout(day(page, "Sunday"), HIIT)).toBeVisible();
    });
  });
});

test.describe("using a finger", () => {
  test.skip(({ isMobile }) => !isMobile, "Desktops use a mouse");

  let openedTabs = 0;
  test.beforeEach(({ page }) => {
    openedTabs = 0;
    page.on("popup", () => openedTabs++);
  });
  test.afterEach(() => {
    expect(openedTabs).toBe(0);
  });

  test("the dates in either sheet line up with the week chart", async ({
    page,
  }) => {
    const today = day(page, "Today");
    const chartDay = page.getByRole("button", {
      name: /^Sunday 3 January, /,
    });
    const { x } = await centreOf(chartDay);
    for (const opener of [
      page.getByRole("button", { name: "Add to Today" }),
      optionsFor(today, HIIT),
    ]) {
      await opener.click();
      const sheet = page.getByRole("dialog");
      const sheetDay = sheet.getByRole("button", {
        name: "Sunday 3 January",
        exact: true,
      });
      await expect(sheetDay).toBeInViewport({ ratio: 1 });
      expect((await centreOf(sheetDay)).x).toBeCloseTo(x, 0);
      await page.keyboard.press("Escape");
      await expect(sheet).toBeHidden();
    }
  });

  test("swiping down closes either sheet", async ({ page }) => {
    const openers = [
      page.getByRole("button", { name: "Add to Sunday" }),
      optionsFor(day(page, "Today"), HIIT),
    ];

    for (const opener of openers) {
      await opener.click();
      const sheet = page.getByRole("dialog");
      await expect(sheet).toBeInViewport({ ratio: 0.99 });

      const title = await centreOf(sheet.getByRole("heading").first());
      await slideFinger(page, {
        from: title,
        to: { x: title.x, y: title.y + 500 },
      });
      await expect(sheet).toBeHidden();
    }
  });

  test("dragging a workout by its bars reorders a day", async ({ page }) => {
    const today = day(page, "Today");
    await slideFinger(page, {
      from: await centreOf(handleFor(today, HIIT)),
      to: await bottomOf(workout(today, STRETCH)),
    });

    await expect(workoutsIn(today)).toContainText([UPPER_BODY, STRETCH, HIIT]);
  });

  test("a done workout can be dropped on a later day in the chart, to do again", async ({
    page,
  }) => {
    await chooseOption(day(page, "Today"), HIIT, "Mark done");
    const sunday = page.getByRole("button", { name: /^Sunday 3 January/ });
    await slideFinger(page, {
      from: await centreOf(handleFor(day(page, "Today"), HIIT)),
      to: await centreOf(sunday),
    });

    await expect(workoutsIn(day(page, "Today"))).toHaveCount(2);
    await expect(workoutsIn(day(page, "Sunday"))).toContainText([HIIT]);
    await expect(sunday).toHaveAccessibleName(/33 min planned/);
    await expect(doneWorkout(day(page, "Sunday"), HIIT)).toBeHidden();
  });

  test("dragging a workout sideways by its bars doesn't mark it done", async ({
    page,
  }) => {
    const today = day(page, "Today");
    const { x, y } = await centreOf(handleFor(today, HIIT));
    await slideFinger(page, { from: { x, y }, to: { x: x + 220, y } });

    await expect(page.locator("[data-drag-preview]")).toBeHidden();
    await expect(doneWorkout(today, HIIT)).toBeHidden();
    await expect(workoutsIn(today)).toContainText([HIIT, UPPER_BODY, STRETCH]);
  });

  test("only the bars hold off Safari's swipe back", async ({ page }) => {
    const touchesCancelled = await page.evaluateHandle(() => {
      const recorded: boolean[] = [];
      window.addEventListener("touchstart", (event) => {
        recorded.push(event.defaultPrevented);
      });
      return recorded;
    });
    const today = day(page, "Today");
    for (const touched of [handleFor(today, HIIT), workout(today, HIIT)]) {
      const { x, y } = await centreOf(touched);
      await slideFinger(page, { from: { x, y }, to: { x: x + 40, y } });
    }

    expect(await touchesCancelled.jsonValue()).toEqual([true, false]);
  });

  test("dragging anywhere but the bars scrolls the week", async ({ page }) => {
    const today = day(page, "Today");
    const from = await centreOf(workout(today, HIIT));
    await slideFinger(page, { from, to: { x: from.x, y: from.y - 200 } });

    await expect(workout(today, HIIT)).not.toBeInViewport();
    await expect(workoutsIn(today)).toContainText([HIIT, UPPER_BODY, STRETCH]);
  });

  test("swiping a workout right marks it done", async ({ page }) => {
    const today = day(page, "Today");
    const { x, y } = await centreOf(workout(today, HIIT));
    await slideFinger(page, { from: { x: x - 80, y }, to: { x: x + 120, y } });

    await expect(doneWorkout(today, HIIT)).toBeVisible();
  });

  test("swiping a workout left removes it from that day only", async ({
    page,
  }) => {
    const today = day(page, "Today");
    const { x, y } = await centreOf(workout(today, STRETCH));
    await slideFinger(page, { from: { x: x + 80, y }, to: { x: x - 120, y } });

    await expect(workoutsIn(today)).toContainText([HIIT, UPPER_BODY]);
    await expect(workoutsIn(today)).toHaveCount(2);
    await expect(doneWorkout(day(page, "Monday"), STRETCH)).toBeVisible();
    await expect(workout(day(page, "Saturday"), STRETCH)).toBeVisible();
  });

  test("a workout swiped off its only day stays in the library", async ({
    page,
  }) => {
    const today = day(page, "Today");
    const { x, y } = await centreOf(workout(today, UPPER_BODY));
    await slideFinger(page, { from: { x: x + 80, y }, to: { x: x - 120, y } });
    await expect(workout(today, UPPER_BODY)).toBeHidden();

    await page.getByRole("button", { name: "Add to Today" }).click();
    await expect(
      page.getByRole("dialog").getByRole("button", { name: UPPER_BODY }),
    ).toBeVisible();
  });

  for (const { direction, towards } of [
    { direction: "right", towards: 1 },
    { direction: "left", towards: -1 },
  ]) {
    test(`swiping ${direction} changes nothing if slid back, or let go too soon`, async ({
      page,
    }) => {
      const today = day(page, "Today");
      const { x, y } = await centreOf(workout(today, HIIT));
      const from = { x: x - 80 * towards, y };
      const justShort = (page.viewportSize()?.width ?? 0) * 0.34;
      await slideFinger(page, {
        from,
        to: { x: x + 120 * towards, y },
        thenBackTo: { x: x - 100 * towards, y },
      });
      await slideFinger(page, {
        from,
        to: { x: from.x + justShort * towards, y },
      });

      await expect
        .poll(async () => (await centreOf(workout(today, HIIT))).x)
        .toBeCloseTo(x);
      await expect(doneWorkout(today, HIIT)).toBeHidden();
      await expect(workoutsIn(today)).toContainText([
        HIIT,
        UPPER_BODY,
        STRETCH,
      ]);
    });
  }

  test("a done workout can only be swiped away", async ({ page }) => {
    const today = day(page, "Today");
    await chooseOption(today, HIIT, "Mark done");
    const { x, y } = await centreOf(workout(today, HIIT));
    await slideFinger(page, { from: { x: x - 80, y }, to: { x: x + 120, y } });
    await expect(doneWorkout(today, HIIT)).toBeVisible();

    await slideFinger(page, { from: { x: x + 80, y }, to: { x: x - 120, y } });
    await expect(workout(today, HIIT)).toBeHidden();
  });

  test("a swiped week stays where it lands", async ({ page }) => {
    const weeks = page.locator("[data-slot=carousel-viewport]");
    const positions = await weeks.evaluateHandle((viewport) => {
      const recorded: number[] = [];
      viewport.addEventListener("scroll", () => {
        recorded.push(viewport.scrollLeft);
      });
      return recorded;
    });
    const { x, y } = await centreOf(weeks);
    await slideFinger(page, { from: { x: x + 120, y }, to: { x: x - 120, y } });
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Next week",
    );
    await page.waitForTimeout(500);

    const travelled = await positions.jsonValue();
    expect(travelled.length).toBeGreaterThan(1);
    expect(travelled).toEqual(travelled.toSorted((a, b) => a - b));
  });

  test("quick swipes never show an empty chart", async ({ page }) => {
    const weeks = page.locator("[data-slot=carousel-viewport]");
    const emptyPositions = await weeks.evaluateHandle((viewport) => {
      const recorded: number[] = [];
      viewport.addEventListener("scroll", () => {
        const { left, right } = viewport.getBoundingClientRect();
        const isChartShowing = [...viewport.querySelectorAll("ol")].some(
          (chart) => {
            const box = chart.getBoundingClientRect();
            return box.left < right && box.right > left;
          },
        );
        if (!isChartShowing) recorded.push(viewport.scrollLeft);
      });
      return recorded;
    });
    const { x, y } = await centreOf(weeks);
    for (let swipe = 0; swipe < 3; swipe++) {
      await slideFinger(page, {
        from: { x: x + 120, y },
        to: { x: x - 120, y },
      });
    }
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "In 3 weeks",
    );

    expect(await emptyPositions.jsonValue()).toEqual([]);
  });

  test("swiping the chart turns to the next week", async ({ page }) => {
    const { x, y } = await centreOf(
      page.getByRole("button", { name: /^Thursday 31 December/ }),
    );
    await slideFinger(page, { from: { x: x + 120, y }, to: { x: x - 120, y } });

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Next week",
    );
  });
});
