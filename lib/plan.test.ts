import { fc, test as propertyTest } from "@fast-check/vitest";
import { describe, expect, test } from "vitest";
import {
  appendPlanned,
  insertPlanned,
  movePlanned,
  nextDayPlanned,
  type Plan,
  positionOf,
  rearrangePlan,
  removePlanned,
  setPlannedDone,
  videoIdsDone,
} from "./plan";

const MONDAY = "2026-12-28";
const TUESDAY = "2026-12-29";
const SUNDAY = "2027-01-03";

const hiit = { id: "hiit", videoId: "video-hiit", done: true };
const legs = { id: "legs", videoId: "video-legs", done: false };
const stretch = { id: "stretch", videoId: "video-stretch", done: false };

const plan: Plan = { [MONDAY]: [hiit, legs], [TUESDAY]: [stretch] };

describe("moving a done workout", () => {
  test("to a day still to come makes it not done", () => {
    const moved = movePlanned(plan, "hiit", SUNDAY, TUESDAY);
    expect(moved[MONDAY]).toEqual([legs]);
    expect(moved[SUNDAY]).toEqual([{ ...hiit, done: false }]);
  });

  test("to today or earlier keeps it done", () => {
    expect(movePlanned(plan, "hiit", TUESDAY, TUESDAY)[TUESDAY]).toEqual([
      stretch,
      hiit,
    ]);
  });

  test("within a day still to come keeps it done", () => {
    const beforeMonday = "2026-12-27";
    const ids = { [MONDAY]: ["legs", "hiit"] };
    expect(rearrangePlan(plan, ids, beforeMonday)[MONDAY]).toEqual([
      legs,
      hiit,
    ]);
  });
});

test("finds the next day a video is still to be done", () => {
  expect(nextDayPlanned(plan, legs.videoId, MONDAY)).toBe(MONDAY);
  expect(nextDayPlanned(plan, legs.videoId, TUESDAY)).toBeUndefined();
  expect(nextDayPlanned(plan, hiit.videoId, MONDAY)).toBeUndefined();
});

describe("changing the plan", () => {
  test("adds to the end of a day that has nothing planned", () => {
    const extra = { ...legs, id: "extra" };
    expect(appendPlanned(plan, extra, SUNDAY)[SUNDAY]).toEqual([extra]);
  });

  test("putting a removed workout back restores the plan", () => {
    const position = positionOf(plan, "hiit");
    expect(position).toEqual({ day: MONDAY, index: 0 });
    const without = removePlanned(plan, "hiit");
    expect(without[MONDAY]).toEqual([legs]);
    expect(insertPlanned(without, hiit, { day: MONDAY, index: 0 })).toEqual(
      plan,
    );
  });

  test("marks only the chosen workout done", () => {
    const changed = setPlannedDone(plan, "legs", true);
    expect(videoIdsDone(changed)).toEqual(
      new Set(["video-hiit", "video-legs"]),
    );
  });

  test("rearranging leaves days it isn't given alone", () => {
    const rearranged = rearrangePlan(
      plan,
      { [MONDAY]: ["legs", "hiit"] },
      TUESDAY,
    );
    expect(rearranged).toEqual({
      [MONDAY]: [legs, hiit],
      [TUESDAY]: [stretch],
    });
  });
});

propertyTest.prop([
  fc.shuffledSubarray(["hiit", "legs", "stretch"]),
  fc.nat({ max: 3 }),
])("rearranging never loses or repeats a workout", (ids, split) => {
  const rearranged = rearrangePlan(
    plan,
    { [MONDAY]: ids.slice(0, split), [TUESDAY]: ids.slice(split) },
    TUESDAY,
  );
  expect(Object.values(rearranged).flat()).toHaveLength(3);
  expect(Object.values(rearranged).flat()).toEqual(
    expect.arrayContaining([hiit, legs, stretch]),
  );
});
