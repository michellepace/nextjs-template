import { fc, test } from "@fast-check/vitest";
import { expect } from "vitest";
import { daysFrom } from "@/lib/dates";
import { mockWorkoutData } from "@/lib/mock-data";
import { axisMaximum, summarise, totalsByDay } from "@/lib/progress";
import { plannedWorkouts } from "@/lib/workouts";

const days = daysFrom("2026-12-21", 7);
const planned = plannedWorkouts(mockWorkoutData("2026-12-28")).filter(
  ({ session }) => days.includes(session.date),
);

test("the stacks add up to the summary", () => {
  const types = totalsByDay(planned, days).flatMap((day) => day.types);
  const summary = summarise(planned);
  expect(types.reduce((sum, type) => sum + type.doneMinutes, 0)).toBe(
    summary.doneMinutes,
  );
  expect(types.reduce((sum, type) => sum + type.plannedMinutes, 0)).toBe(
    summary.plannedMinutes,
  );
  expect(summary.doneCount).toBeLessThan(summary.plannedCount);
});

test("days without workouts stay on the chart", () => {
  const totals = totalsByDay(planned, days);
  expect(totals.map(({ date }) => date)).toEqual(days);
  expect(totals.at(-1)?.types).toEqual([]);
});

test.prop([fc.integer({ min: 0, max: 600 })])(
  "the axis always fits the tallest day",
  (minutes) => {
    expect(axisMaximum(minutes)).toBeGreaterThanOrEqual(minutes);
  },
);
