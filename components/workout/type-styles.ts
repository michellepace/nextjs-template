import type { WorkoutType } from "@/lib/workout-types";

export const typeFill: Record<WorkoutType, string> = {
  lower: "bg-lower",
  upper: "bg-upper",
  full: "bg-full",
  hiit: "bg-hiit",
  pilates: "bg-pilates",
  stretch: "bg-stretch",
};

export const typeOutline: Record<WorkoutType, string> = {
  lower: "border-lower",
  upper: "border-upper",
  full: "border-full",
  hiit: "border-hiit",
  pilates: "border-pilates",
  stretch: "border-stretch",
};
