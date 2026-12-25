import { fc, test } from "@fast-check/vitest";
import { describe, expect } from "vitest";
import {
  filterWorkouts,
  groupByDay,
  type ScheduledWorkout,
  type TimeOfDay,
  type Workout,
  workouts,
} from "./workouts";

const workout: Workout = {
  id: "sample",
  title: "Sample",
  channel: "Sample channel",
  minutes: 10,
  thumbnail: "/workouts/sample.svg",
};

function scheduled(
  id: string,
  date: string,
  time: TimeOfDay,
): ScheduledWorkout {
  return { id, date, time, note: "", done: false, workout };
}

describe("filterWorkouts", () => {
  test("ignores case and surrounding spaces", () => {
    const found = filterWorkouts(workouts, { search: " YOGA ", channel: null });
    expect(found.map((match) => match.id)).toEqual(["yin-hips"]);
  });

  test("combines search and channel", () => {
    const filters = { search: "yoga", channel: "Iron & Oats" };
    expect(filterWorkouts(workouts, filters)).toEqual([]);
  });
});

describe("groupByDay", () => {
  test("orders days, then times of day", () => {
    const groups = groupByDay([
      scheduled("a", "2027-01-02", "evening"),
      scheduled("b", "2026-12-31", "afternoon"),
      scheduled("c", "2027-01-02", "morning"),
    ]);
    expect(
      groups.map((day) => [day.date, day.items.map((item) => item.id)]),
    ).toEqual([
      ["2026-12-31", ["b"]],
      ["2027-01-02", ["c", "a"]],
    ]);
  });

  test.prop([
    fc.array(
      fc.record({
        date: fc.constantFrom("2026-12-31", "2027-01-01", "2027-01-02"),
        time: fc.constantFrom<TimeOfDay>("morning", "afternoon", "evening"),
      }),
    ),
  ])("keeps every workout and never repeats a day", (slots) => {
    const groups = groupByDay(
      slots.map((slot, i) => scheduled(String(i), slot.date, slot.time)),
    );
    expect(groups.flatMap((day) => day.items)).toHaveLength(slots.length);
    expect(new Set(groups.map((day) => day.date)).size).toBe(groups.length);
  });
});
