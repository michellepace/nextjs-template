import type { WorkoutType } from "@/lib/workouts";

export const workoutTypeColour: Record<WorkoutType, string> = {
  "lower-body": "bg-workout-lower-body",
  "upper-body": "bg-workout-upper-body",
  "full-body": "bg-workout-full-body",
  hiit: "bg-workout-hiit",
  pilates: "bg-workout-pilates",
  stretching: "bg-workout-stretching",
};
