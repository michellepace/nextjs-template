import { expect, test } from "vitest";
import { matchesSearch, type Workout } from "./workouts";

const yoga: Workout = {
  videoId: "yoga-video-",
  title: "60 Min Yin Yoga",
  channel: "Yoga with Kassandra",
  durationSeconds: 3571,
  type: "stretching",
};

test.each(["", "yin", "YOGA kassandra", "stretch 60", " yin "])(
  "searching '%s' finds the workout",
  (search) => {
    expect(matchesSearch(yoga, search)).toBe(true);
  },
);

test("every word searched for has to match", () => {
  expect(matchesSearch(yoga, "yoga hiit")).toBe(false);
});
