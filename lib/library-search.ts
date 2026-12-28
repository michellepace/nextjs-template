import { workoutTypeLabel } from "@/lib/workout-types";
import type { Workout } from "@/lib/workouts";

export function workoutsMatching(
  workouts: Workout[],
  query: string,
): Workout[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return workouts.filter(({ title, channel, type }) => {
    const text = `${title} ${channel} ${workoutTypeLabel(type)}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
