import { expect, test } from "vitest";
import { guessWorkoutType } from "@/lib/workout-types";

test.for([
  ["Leg Day Express", "lower"],
  ["Arms and Shoulders Finisher", "upper"],
  ["Low Impact HIIT", "hiit"],
  ["Wall Pilates for Beginners", "pilates"],
  ["Ten Minute Stretch Before Bed", "stretch"],
  ["Full-body kettlebell", "full"],
  ["Something else", "full"],
] as const)("guesses the type of %s", ([title, type]) => {
  expect(guessWorkoutType(title)).toBe(type);
});
