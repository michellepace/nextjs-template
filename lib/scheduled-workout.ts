import { type Plan, type PlannedWorkout, workoutsOn } from "./plan";
import type { Day } from "./week";
import type { Workout } from "./workouts";

export interface ScheduledWorkout extends PlannedWorkout {
  workout: Workout;
}

export function withWorkoutDetails(
  planned: readonly PlannedWorkout[],
  library: readonly Workout[],
): ScheduledWorkout[] {
  return planned.flatMap((entry) => {
    const workout = library.find(({ videoId }) => videoId === entry.videoId);
    return workout ? { ...entry, workout } : [];
  });
}

export function scheduledOn(
  day: Day,
  plan: Plan,
  library: readonly Workout[],
): ScheduledWorkout[] {
  return withWorkoutDetails(workoutsOn(plan, day), library);
}

export function totalSeconds(scheduled: readonly ScheduledWorkout[]): number {
  return scheduled.reduce(
    (total, { workout }) => total + workout.durationSeconds,
    0,
  );
}
