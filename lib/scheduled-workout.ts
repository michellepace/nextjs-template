import { type Plan, type PlannedWorkout, workoutsOn } from "./plan";
import type { Day } from "./week";
import type { Workout } from "./workouts";

export interface ScheduledWorkout extends PlannedWorkout {
  workout: Workout;
}

export function scheduledOn(
  day: Day,
  plan: Plan,
  library: readonly Workout[],
): ScheduledWorkout[] {
  return workoutsOn(plan, day).flatMap((planned) => {
    const workout = library.find(({ videoId }) => videoId === planned.videoId);
    return workout ? { ...planned, workout } : [];
  });
}

export function totalSeconds(scheduled: readonly ScheduledWorkout[]): number {
  return scheduled.reduce(
    (total, { workout }) => total + workout.durationSeconds,
    0,
  );
}
